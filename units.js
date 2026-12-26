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
]},
// ===== Unit 10 =====
10:{bia:"bia",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"zoo",chon:["zoo","zebra","zebu"]},
 {nghe:"zebra",chon:["zebra","zebu","zoo"]},
 {nghe:"zebu",chon:["zebu","zoo","zebra"]}]},
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"zoo",mau:"_oo",dung:"zoo",chon:["z","s","k"],doc:"zoo"},
 {tranh:"zebra",mau:"_ebra",dung:"zebra",chon:["z","s","t"],doc:"zebra"}]}]},
// Bài 2
{ten:"Hoàn thành từ",phan:[
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"zebu",mau:"_ebu",dung:"zebu",chon:["z","s","k"],doc:"zebu"},
 {tranh:"zebra",mau:"ze_ra",dung:"zebra",chon:["b","d","m"],doc:"zebra"},
 {tranh:"zoo",mau:"z_o",dung:"zoo",chon:["o","a","e"],doc:"zoo"}]},
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"zebu",nghe:"zebu",mau:"_e_u",dung:"zebu",chu:["z","b","s"],doc:"zebu"},
 {tranh:"zebra",nghe:"zebra",mau:"_eb_a",dung:"zebra",chu:["z","r","s"],doc:"zebra"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"zoo",nghe:"zoo",mau:"_o_",dung:"zoo",chu:["z","o","s"],doc:"zoo"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"that_zebra",chon:["zebra","zebu","zoo"]},
 {nghe:"like_zebu",chon:["zebu","zebra","zoo"]},
 {nghe:"at_zoo",chon:["zoo","zebu","zebra"]},
 {nghe:"like_zebra",chon:["zebra","zoo","zebu"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"zebra",chon:["That's a zebra.","That's a zebu.","We're at the zoo."],doc:"that_zebra"},
 {tranh:"zebu_yes",hoi:"Do you like the zebu?",nghe:"like_zebu",chon:["Yes, I do.","No, I don't."],doc:"yes"},
 {tranh:"zoo_no",hoi:"Do you like the zoo?",nghe:"like_zoo",chon:["No, I don't.","Yes, I do."],doc:"no"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"zoo",mau:"We're at the _.",chon:["zoo","zebra","zebu"],doc:"at_zoo"},
 {tranh:"zebu",mau:"That's a _.",chon:["zebu","zebra","zoo"],doc:"that_zebu"}]}]},
// Bài 5
{ten:"Điền từ và xếp câu",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"zebra",mau:"Do you _ the zebra?",chon:["like","that's","yes"],doc:"like_zebra"},
 {tranh:"zoo_yes",mau:"Yes, I _.",chon:["do","don't","like"],doc:"yes"}]},
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"zebra",dung:"That's a zebra.",doc:"that_zebra"},
 {tranh:"zoo",dung:"We're at the zoo.",doc:"at_zoo"},
 {tranh:"zebu",dung:"Do you like the zebu?",doc:"like_zebu"}]}]},
// Bài 6
{ten:"Luyện nói 1: Do you like",phan:[
{ten:"Nghe và nói lại câu hỏi",kieu:"noi",cau:[
 {tranh:"zoo",nghe:"like_zoo",lai:1,hoi:"Em tập hỏi nhé:",dung:"Do you like the zoo?",chinh:"zoo",doc:"like_zoo"},
 {tranh:"zebra",nghe:"like_zebra",lai:1,hoi:"Em tập hỏi nhé:",dung:"Do you like the zebra?",chinh:"zebra",doc:"like_zebra"},
 {tranh:"zebu",nghe:"like_zebu",lai:1,hoi:"Em tập hỏi nhé:",dung:"Do you like the zebu?",chinh:"zebu",doc:"like_zebu"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"zebra_yes",nghe:"like_zebra",hoi:"Do you like the zebra?",dung:"Yes, I do.",chinh:"Yes",doc:"yes"},
 {tranh:"zebu_no",nghe:"like_zebu",hoi:"Do you like the zebu?",dung:"No, I don't.",chinh:"No",doc:"no"}]}]},
// Bài 7
{ten:"Luyện nói 2: That's a",phan:[
{ten:"Nghe và nói lại",kieu:"noi",cau:[
 {tranh:"zebra",nghe:"that_zebra",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"That's a zebra.",chinh:"zebra",doc:"that_zebra"}]},
{ten:"Nhìn tranh và nói",kieu:"noi",cau:[
 {tranh:"zebra",hoi:"Em nhìn tranh và nói:",dung:"That's a zebra.",chinh:"zebra",doc:"that_zebra"},
 {tranh:"zebu",hoi:"Em nhìn tranh và nói:",dung:"That's a zebu.",chinh:"zebu",doc:"that_zebu"},
 {tranh:"zoo",hoi:"Em nhìn tranh và nói:",dung:"We're at the zoo.",chinh:"zoo",doc:"at_zoo"}]}]}
]},
// ===== Unit 11 =====
11:{bia:"bia",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"sliding",chon:["sliding","riding","driving"]},
 {nghe:"riding",chon:["riding","driving","sliding"]},
 {nghe:"driving",chon:["driving","sliding","riding"]}]},
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"riding",mau:"r_ding",dung:"riding",chon:["i","a","e"],doc:"riding"},
 {tranh:"sliding",mau:"sl_ding",dung:"sliding",chon:["i","o","a"],doc:"sliding"}]}]},
// Bài 2
{ten:"Hoàn thành từ",phan:[
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"driving",mau:"dr_ving",dung:"driving",chon:["i","a","e"],doc:"driving"},
 {tranh:"sliding",mau:"s_iding",dung:"sliding",chon:["l","n","r"],doc:"sliding"},
 {tranh:"riding",mau:"_iding",dung:"riding",chon:["r","w","l"],doc:"riding"}]},
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"riding",nghe:"riding",mau:"r_d_ng",dung:"riding",chu:["i","i","a"],doc:"riding"},
 {tranh:"driving",nghe:"driving",mau:"d_i_ing",dung:"driving",chu:["r","v","l"],doc:"driving"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"sliding",nghe:"sliding",mau:"s_i_ing",dung:"sliding",chu:["l","d","r"],doc:"sliding"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"they_slide",chon:["sliding","bikes","cars"]},
 {nghe:"they_ride",chon:["bikes","cars","sliding"]},
 {nghe:"they_drive",chon:["cars","sliding","bikes"]},
 {nghe:"she_bike",chon:["riding","girlcar","boybike"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"cars",chon:["They're driving cars.","They're riding bikes.","They're sliding."],doc:"they_drive"},
 {tranh:"riding",chon:["She's riding a bike.","She's driving a car.","He's riding a bike."],doc:"she_bike"},
 {tranh:"driving",chon:["He's driving a car.","He's riding a bike.","She's driving a car."],doc:"he_car"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"sliding",mau:"They're _.",chon:["sliding","riding bikes","driving cars"],doc:"they_slide"},
 {tranh:"bikes",mau:"They're _ bikes.",chon:["riding","driving","sliding"],doc:"they_ride"}]}]},
// Bài 5
{ten:"Điền từ và xếp câu",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"driving",mau:"He's _ a car.",chon:["driving","riding","sliding"],doc:"he_car"},
 {tranh:"riding",mau:"_ riding a bike.",chon:["She's","He's","They're"],doc:"she_bike"}]},
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"sliding",dung:"They're sliding.",doc:"they_slide"},
 {tranh:"bikes",dung:"They're riding bikes.",doc:"they_ride"},
 {tranh:"driving",dung:"He's driving a car.",doc:"he_car"}]}]},
// Bài 6
{ten:"Luyện nói 1: They're",phan:[
{ten:"Nghe và nói lại",kieu:"noi",cau:[
 {tranh:"bikes",nghe:"they_ride",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"They're riding bikes.",chinh:"riding",doc:"they_ride"}]},
{ten:"Nhìn tranh và nói",kieu:"noi",cau:[
 {tranh:"sliding",hoi:"Em nhìn tranh và nói:",dung:"They're sliding.",chinh:"sliding",doc:"they_slide"},
 {tranh:"bikes",hoi:"Em nhìn tranh và nói:",dung:"They're riding bikes.",chinh:"riding",doc:"they_ride"},
 {tranh:"cars",hoi:"Em nhìn tranh và nói:",dung:"They're driving cars.",chinh:"driving",doc:"they_drive"}]}]},
// Bài 7
{ten:"Luyện nói 2: She's, He's",phan:[
{ten:"Nghe và nói lại",kieu:"noi",cau:[
 {tranh:"riding",nghe:"she_bike",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"She's riding a bike.",chinh:"riding",doc:"she_bike"}]},
{ten:"Nhìn tranh và nói",kieu:"noi",cau:[
 {tranh:"driving",hoi:"Em nhìn tranh và nói:",dung:"He's driving a car.",chinh:"driving",doc:"he_car"},
 {tranh:"girlcar",hoi:"Em nhìn tranh và nói:",dung:"She's driving a car.",chinh:"driving",doc:"she_car"},
 {tranh:"boybike",hoi:"Em nhìn tranh và nói:",dung:"He's riding a bike.",chinh:"riding",doc:"he_bike"}]}]}
]},
// ===== Unit 12 =====
12:{bia:"bia",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"grapes",chon:["grapes","cake","table"]},
 {nghe:"cake",chon:["cake","table","grapes"]},
 {nghe:"table",chon:["table","grapes","cake"]}]},
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"cake",mau:"c_ke",dung:"cake",chon:["a","i","o"],doc:"cake"},
 {tranh:"table",mau:"t_ble",dung:"table",chon:["a","o","u"],doc:"table"}]}]},
// Bài 2
{ten:"Hoàn thành từ",phan:[
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"grapes",mau:"gr_pes",dung:"grapes",chon:["a","i","o"],doc:"grapes"},
 {tranh:"cake",mau:"ca_e",dung:"cake",chon:["k","v","m"],doc:"cake"},
 {tranh:"table",mau:"_able",dung:"table",chon:["t","c","f"],doc:"table"}]},
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"cake",nghe:"cake",mau:"_a_e",dung:"cake",chu:["c","k","g"],doc:"cake"},
 {tranh:"table",nghe:"table",mau:"t_b_e",dung:"table",chu:["a","l","o"],doc:"table"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"grapes",nghe:"grapes",mau:"g_a_es",dung:"grapes",chu:["r","p","b"],doc:"grapes"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"cake_table",chon:["cake_table","grapes_table","table"]},
 {nghe:"grapes_table",chon:["grapes_table","cake_table","she_grapes"]},
 {nghe:"he_cake",chon:["he_cake","she_grapes","cake_table"]},
 {nghe:"she_grapes",chon:["she_grapes","he_cake","grapes_table"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"cake_table",chon:["The cake is on the table.","The grapes are on the table."],doc:"cake_table"},
 {tranh:"grapes_table",chon:["The grapes are on the table.","The cake is on the table."],doc:"grapes_table"},
 {tranh:"he_cake",chon:["He's having a cake.","She's having grapes.","The grapes are on the table."],doc:"he_cake"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"cake_table",mau:"The _ is on the table.",chon:["cake","grapes","table"],doc:"cake_table"},
 {tranh:"she_grapes",mau:"She's having _.",chon:["grapes","a cake","a table"],doc:"she_grapes"}]}]},
// Bài 5
{ten:"Điền từ và xếp câu",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"grapes_table",mau:"The grapes are on the _.",chon:["table","cake","grapes"],doc:"grapes_table"},
 {tranh:"he_cake",mau:"He's _ a cake.",chon:["having","table","grapes"],doc:"he_cake"}]},
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"she_grapes",dung:"She's having grapes.",doc:"she_grapes"},
 {tranh:"he_cake",dung:"He's having a cake.",doc:"he_cake"},
 {tranh:"cake_table",dung:"The cake is on the table.",doc:"cake_table"}]}]},
// Bài 6
{ten:"Luyện nói 1: on the table",phan:[
{ten:"Nghe và nói lại",kieu:"noi",cau:[
 {tranh:"cake_table",nghe:"cake_table",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"The cake is on the table.",chinh:"table",doc:"cake_table"},
 {tranh:"grapes_table",nghe:"grapes_table",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"The grapes are on the table.",chinh:"table",doc:"grapes_table"}]},
{ten:"Nhìn tranh và nói",kieu:"noi",cau:[
 {tranh:"cake_table",hoi:"Em nhìn tranh và nói:",dung:"The cake is on the table.",chinh:"cake",doc:"cake_table"},
 {tranh:"grapes_table",hoi:"Em nhìn tranh và nói:",dung:"The grapes are on the table.",chinh:"grapes",doc:"grapes_table"}]}]},
// Bài 7
{ten:"Luyện nói 2: He's having",phan:[
{ten:"Nghe và nói lại",kieu:"noi",cau:[
 {tranh:"he_cake",nghe:"he_cake",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"He's having a cake.",chinh:"cake",doc:"he_cake"},
 {tranh:"she_grapes",nghe:"she_grapes",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"She's having grapes.",chinh:"grapes",doc:"she_grapes"}]},
{ten:"Nhìn tranh và nói",kieu:"noi",cau:[
 {tranh:"he_cake",hoi:"Em nhìn tranh và nói:",dung:"He's having a cake.",chinh:"cake",doc:"he_cake"},
 {tranh:"she_grapes",hoi:"Em nhìn tranh và nói:",dung:"She's having grapes.",chinh:"grapes",doc:"she_grapes"}]}]}
]},
// ===== Unit 13 =====
13:{bia:"bia",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"eleven",chon:["n11","n13","n15"]},
 {nghe:"thirteen",chon:["n13","n14","n11"]},
 {nghe:"fourteen",chon:["n14","n15","n13"]},
 {nghe:"fifteen",chon:["n15","n14","n11"]}]},
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"n11",mau:"eleve_",dung:"eleven",chon:["n","m","t"],doc:"eleven"}]}]},
// Bài 2
{ten:"Hoàn thành từ",phan:[
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"n13",mau:"thirtee_",dung:"thirteen",chon:["n","m","d"],doc:"thirteen"},
 {tranh:"n14",mau:"_ourteen",dung:"fourteen",chon:["f","p","t"],doc:"fourteen"},
 {tranh:"n15",mau:"fi_teen",dung:"fifteen",chon:["f","v","s"],doc:"fifteen"}]},
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"n11",nghe:"eleven",mau:"e_eve_",dung:"eleven",chu:["l","n","r"],doc:"eleven"},
 {tranh:"n15",nghe:"fifteen",mau:"_iftee_",dung:"fifteen",chu:["f","n","m"],doc:"fifteen"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"n14",nghe:"fourteen",mau:"four_ee_",dung:"fourteen",chu:["t","n","d"],doc:"fourteen"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"its13",chon:["s13","s15","s14"]},
 {nghe:"its11",chon:["s11","s14","s13"]},
 {nghe:"its15",chon:["s15","s13","s11"]},
 {nghe:"its14",chon:["s14","s11","s15"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"s11",hoi:"What number is it?",nghe:"q",chon:["It's eleven.","It's thirteen.","It's fifteen."],doc:"its11"},
 {tranh:"s14",hoi:"What number is it?",nghe:"q",chon:["It's fourteen.","It's fifteen.","It's eleven."],doc:"its14"},
 {tranh:"balls13",hoi:"How many balls?",nghe:"balls",chon:["Thirteen.","Eleven."],doc:"thirteen"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"s15",mau:"It's _.",chon:["fifteen","thirteen","fourteen"],doc:"its15"},
 {tranh:"s13",mau:"It's _.",chon:["thirteen","eleven","fifteen"],doc:"its13"}]}]},
// Bài 5
{ten:"Điền từ và xếp câu",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"s14",mau:"What _ is it?",chon:["number","many","eleven"],doc:"q"},
 {tranh:"dolls15",mau:"How _ dolls?",chon:["many","number","it"],doc:"dolls"}]},
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"s11",dung:"It's eleven.",doc:"its11"},
 {tranh:"balls11",dung:"How many balls?",doc:"balls"},
 {tranh:"s15",dung:"What number is it?",doc:"q"}]}]},
// Bài 6
{ten:"Luyện nói 1: What number",phan:[
{ten:"Nghe và nói lại câu hỏi",kieu:"noi",cau:[
 {nghe:"q",lai:1,hoi:"Em tập hỏi nhé:",dung:"What number is it?",chinh:"number",doc:"q"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"s11",nghe:"q",hoi:"What number is it?",dung:"It's eleven.",chinh:"eleven",doc:"its11"},
 {tranh:"s13",nghe:"q",hoi:"What number is it?",dung:"It's thirteen.",chinh:"thirteen",doc:"its13"},
 {tranh:"s14",nghe:"q",hoi:"What number is it?",dung:"It's fourteen.",chinh:"fourteen",doc:"its14"},
 {tranh:"s15",nghe:"q",hoi:"What number is it?",dung:"It's fifteen.",chinh:"fifteen",doc:"its15"}]}]},
// Bài 7
{ten:"Luyện nói 2: How many",phan:[
{ten:"Nghe và nói lại câu hỏi",kieu:"noi",cau:[
 {nghe:"balls",lai:1,hoi:"Em tập hỏi nhé:",dung:"How many balls?",chinh:"balls",doc:"balls"},
 {nghe:"dolls",lai:1,hoi:"Em tập hỏi nhé:",dung:"How many dolls?",chinh:"dolls",doc:"dolls"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"balls11",nghe:"balls",hoi:"How many balls?",dung:"Eleven.",chinh:"Eleven",doc:"eleven"},
 {tranh:"balls13",nghe:"balls",hoi:"How many balls?",dung:"Thirteen.",chinh:"Thirteen",doc:"thirteen"},
 {tranh:"dolls14",nghe:"dolls",hoi:"How many dolls?",dung:"Fourteen.",chinh:"Fourteen",doc:"fourteen"},
 {tranh:"dolls15",nghe:"dolls",hoi:"How many dolls?",dung:"Fifteen.",chinh:"Fifteen",doc:"fifteen"}]}]}
]},
// ===== Unit 14 =====
14:{bia:"bia",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"brother",chon:["brother","sister","grandmother"]},
 {nghe:"sister",chon:["sister","grandmother","brother"]},
 {nghe:"grandmother",chon:["grandmother","brother","sister"]}]},
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"brother",mau:"_rother",dung:"brother",chon:["b","d","m"],doc:"brother"},
 {tranh:"sister",mau:"sist_r",dung:"sister",chon:["e","a","i"],doc:"sister"}]}]},
// Bài 2
{ten:"Hoàn thành từ",phan:[
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"sister",mau:"_ister",dung:"sister",chon:["s","z","t"],doc:"sister"},
 {tranh:"brother",mau:"broth_r",dung:"brother",chon:["e","a","o"],doc:"brother"},
 {tranh:"grandmother",mau:"grandmoth_r",dung:"grandmother",chon:["e","a","u"],doc:"grandmother"}]},
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"sister",nghe:"sister",mau:"sis__r",dung:"sister",chu:["t","e","a"],doc:"sister"},
 {tranh:"brother",nghe:"brother",mau:"broth__",dung:"brother",chu:["e","r","a"],doc:"brother"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"grandmother",nghe:"grandmother",mau:"grand_oth_r",dung:"grandmother",chu:["m","e","n"],doc:"grandmother"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"my_sister",chon:["sister","brother","grandmother"]},
 {nghe:"my_grandmother",chon:["grandmother","sister","brother"]},
 {nghe:"he19",chon:["brother19","sister16","grandmother"]},
 {nghe:"she16",chon:["sister16","brother19","grandmother"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"brother",chon:["That's my brother.","That's my sister.","That's my grandmother."],doc:"my_brother"},
 {tranh:"brother19",hoi:"How old is your brother?",nghe:"old_brother",chon:["He's nineteen.","She's sixteen."],doc:"he19"},
 {tranh:"sister16",hoi:"How old is your sister?",nghe:"old_sister",chon:["She's sixteen.","He's nineteen."],doc:"she16"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"grandmother",mau:"That's my _.",chon:["grandmother","sister","brother"],doc:"my_grandmother"},
 {tranh:"sister",mau:"She's my _.",chon:["sister","brother","grandmother"],doc:"she_sister"}]}]},
// Bài 5
{ten:"Điền từ và xếp câu",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"sister16",mau:"How _ is your sister?",chon:["old","my","sixteen"],doc:"old_sister"},
 {tranh:"brother19",mau:"_ nineteen.",chon:["He's","She's","How"],doc:"he19"}]},
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"sister",dung:"That's my sister.",doc:"my_sister"},
 {tranh:"grandmother",dung:"That's my grandmother.",doc:"my_grandmother"},
 {tranh:"brother19",dung:"How old is your brother?",doc:"old_brother"}]}]},
// Bài 6
{ten:"Luyện nói 1: That's my",phan:[
{ten:"Nghe và nói lại",kieu:"noi",cau:[
 {tranh:"brother",nghe:"my_brother",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"That's my brother.",chinh:"brother",doc:"my_brother"}]},
{ten:"Nhìn tranh và nói",kieu:"noi",cau:[
 {tranh:"sister",hoi:"Em nhìn tranh và nói:",dung:"That's my sister.",chinh:"sister",doc:"my_sister"},
 {tranh:"brother",hoi:"Em nhìn tranh và nói:",dung:"That's my brother.",chinh:"brother",doc:"my_brother"},
 {tranh:"grandmother",hoi:"Em nhìn tranh và nói:",dung:"That's my grandmother.",chinh:"grandmother",doc:"my_grandmother"}]}]},
// Bài 7
{ten:"Luyện nói 2: How old",phan:[
{ten:"Nghe và nói lại câu hỏi",kieu:"noi",cau:[
 {tranh:"brother",nghe:"old_brother",lai:1,hoi:"Em tập hỏi nhé:",dung:"How old is your brother?",chinh:"brother",doc:"old_brother"},
 {tranh:"sister",nghe:"old_sister",lai:1,hoi:"Em tập hỏi nhé:",dung:"How old is your sister?",chinh:"sister",doc:"old_sister"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"brother19",nghe:"old_brother",hoi:"How old is your brother?",dung:"He's nineteen.",chinh:"nineteen",doc:"he19"},
 {tranh:"sister16",nghe:"old_sister",hoi:"How old is your sister?",dung:"She's sixteen.",chinh:"sixteen",doc:"she16"}]}]}
]},
// ===== Unit 15 =====
15:{bia:"bia",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"shirts",chon:["shirts","shoes","shorts"]},
 {nghe:"shoes",chon:["shoes","shorts","shirts"]},
 {nghe:"shorts",chon:["shorts","shirts","shoes"]}]},
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"shoes",mau:"_oes",dung:"shoes",chon:["sh","ch","th"],doc:"shoes"},
 {tranh:"shirts",mau:"_irts",dung:"shirts",chon:["sh","ch","th"],doc:"shirts"}]}]},
// Bài 2
{ten:"Hoàn thành từ",phan:[
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"shorts",mau:"_orts",dung:"shorts",chon:["sh","ch","th"],doc:"shorts"},
 {tranh:"shirts",mau:"sh_rts",dung:"shirts",chon:["i","a","o"],doc:"shirts"},
 {tranh:"shoes",mau:"sh_es",dung:"shoes",chon:["o","a","u"],doc:"shoes"}]},
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"shoes",nghe:"shoes",mau:"__oes",dung:"shoes",chu:["s","h","c"],doc:"shoes"},
 {tranh:"shorts",nghe:"shorts",mau:"__orts",dung:"shorts",chu:["s","h","t"],doc:"shorts"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"shirts",nghe:"shirts",mau:"__irts",dung:"shirts",chu:["s","h","c"],doc:"shirts"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"where_shoes",chon:["shoes","shirts","shorts"]},
 {nghe:"like_shirts",chon:["shirts","shorts","shoes"]},
 {nghe:"where_shorts",chon:["shorts","shoes","shirts"]},
 {nghe:"like_shoes",chon:["shoes","shorts","shirts"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"shoes",chon:["Where are the shoes?","Where are the shirts?","Where are the shorts?"],doc:"where_shoes"},
 {tranh:"shorts",hoi:"Where are the shorts?",nghe:"where_shorts",chon:["Over there.","I like shirts."],doc:"over"},
 {tranh:"shirts",chon:["I like shirts.","I like shoes.","I like shorts."],doc:"like_shirts"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"shorts",mau:"Where are the _?",chon:["shorts","shirts","shoes"],doc:"where_shorts"},
 {tranh:"shoes",mau:"I like _.",chon:["shoes","shorts","shirts"],doc:"like_shoes"}]}]},
// Bài 5
{ten:"Điền từ và xếp câu",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"shirts",mau:"_ are the shirts?",chon:["Where","Over","There"],doc:"where_shirts"},
 {tranh:"shoes",mau:"Over _.",chon:["there","where","like"],doc:"over"}]},
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"shorts",dung:"I like shorts.",doc:"like_shorts"},
 {tranh:"shoes",dung:"Where are the shoes?",doc:"where_shoes"},
 {tranh:"shirts",dung:"Where are the shirts?",doc:"where_shirts"}]}]},
// Bài 6
{ten:"Luyện nói 1: Where are the",phan:[
{ten:"Nghe và nói lại câu hỏi",kieu:"noi",cau:[
 {tranh:"shoes",nghe:"where_shoes",lai:1,hoi:"Em tập hỏi nhé:",dung:"Where are the shoes?",chinh:"shoes",doc:"where_shoes"},
 {tranh:"shirts",nghe:"where_shirts",lai:1,hoi:"Em tập hỏi nhé:",dung:"Where are the shirts?",chinh:"shirts",doc:"where_shirts"},
 {tranh:"shorts",nghe:"where_shorts",lai:1,hoi:"Em tập hỏi nhé:",dung:"Where are the shorts?",chinh:"shorts",doc:"where_shorts"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"shoes",nghe:"where_shoes",hoi:"Where are the shoes?",dung:"Over there.",chinh:"there",doc:"over"}]}]},
// Bài 7
{ten:"Luyện nói 2: I like",phan:[
{ten:"Nghe và nói lại",kieu:"noi",cau:[
 {tranh:"shoes",nghe:"like_shoes",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"I like shoes.",chinh:"shoes",doc:"like_shoes"}]},
{ten:"Nhìn tranh và nói",kieu:"noi",cau:[
 {tranh:"shirts",hoi:"Em nhìn tranh và nói:",dung:"I like shirts.",chinh:"shirts",doc:"like_shirts"},
 {tranh:"shorts",hoi:"Em nhìn tranh và nói:",dung:"I like shorts.",chinh:"shorts",doc:"like_shorts"},
 {tranh:"shoes",hoi:"Em nhìn tranh và nói:",dung:"I like shoes.",chinh:"shoes",doc:"like_shoes"}]}]}
]},
// ===== Unit 16 =====
16:{bia:"bia",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"tent",chon:["tent","teapot","blanket"]},
 {nghe:"teapot",chon:["teapot","blanket","tent"]},
 {nghe:"blanket",chon:["blanket","tent","teapot"]}]},
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"tent",mau:"_ent",dung:"tent",chon:["t","d","k"],doc:"tent"},
 {tranh:"teapot",mau:"_eapot",dung:"teapot",chon:["t","d","p"],doc:"teapot"}]}]},
// Bài 2
{ten:"Hoàn thành từ",phan:[
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"blanket",mau:"blanke_",dung:"blanket",chon:["t","k","d"],doc:"blanket"},
 {tranh:"tent",mau:"ten_",dung:"tent",chon:["t","k","m"],doc:"tent"},
 {tranh:"teapot",mau:"tea_ot",dung:"teapot",chon:["p","b","t"],doc:"teapot"}]},
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"tent",nghe:"tent",mau:"_en_",dung:"tent",chu:["t","t","d"],doc:"tent"},
 {tranh:"teapot",nghe:"teapot",mau:"_ea_ot",dung:"teapot",chu:["t","p","b"],doc:"teapot"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"blanket",nghe:"blanket",mau:"_lanke_",dung:"blanket",chu:["b","t","d"],doc:"blanket"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"teapot_on",chon:["teapot_table","blanket_tent","blanket"]},
 {nghe:"blanket_in",chon:["blanket_tent","teapot_table","teapot"]},
 {nghe:"tent_near",chon:["tent_fence","teapot_table","blanket"]},
 {nghe:"its_on",chon:["teapot_table","blanket_tent","blanket"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"teapot_table",chon:["The teapot is on the table.","The blanket is in the tent.","The tent is near the fence."],doc:"teapot_on"},
 {tranh:"blanket_tent",hoi:"Is the blanket near the tent?",nghe:"q_blanket",chon:["No, it isn't. It's in the tent.","No, it isn't. It's on the table."],doc:"no_tent"},
 {tranh:"tent_fence",chon:["The tent is near the fence.","The teapot is on the table."],doc:"tent_near"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"blanket_tent",mau:"The _ is in the tent.",chon:["blanket","teapot","table"],doc:"blanket_in"},
 {tranh:"tent_fence",mau:"The _ is near the fence.",chon:["tent","teapot","blanket"],doc:"tent_near"}]}]},
// Bài 5
{ten:"Điền từ và xếp câu",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"teapot_table",mau:"The teapot is _ the table.",chon:["on","in","is"],doc:"teapot_on"},
 {tranh:"blanket_tent",mau:"It's _ the tent.",chon:["in","on","it"],doc:"its_in"}]},
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"blanket_tent",dung:"It's in the tent.",doc:"its_in"},
 {tranh:"tent_fence",dung:"The tent is near the fence.",doc:"tent_near"},
 {tranh:"teapot_table",dung:"The teapot is on the table.",doc:"teapot_on"}]}]},
// Bài 6
{ten:"Luyện nói 1: Is the ... near",phan:[
{ten:"Nghe và nói lại câu hỏi",kieu:"noi",cau:[
 {tranh:"blanket_tent",nghe:"q_blanket",lai:1,hoi:"Em tập hỏi nhé:",dung:"Is the blanket near the tent?",chinh:"blanket",doc:"q_blanket"},
 {tranh:"teapot_table",nghe:"q_teapot",lai:1,hoi:"Em tập hỏi nhé:",dung:"Is the teapot near the table?",chinh:"teapot",doc:"q_teapot"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"blanket_tent",nghe:"q_blanket",hoi:"Is the blanket near the tent?",dung:"No, it isn't. It's in the tent.",chinh:"tent",doc:"no_tent"},
 {tranh:"teapot_table",nghe:"q_teapot",hoi:"Is the teapot near the table?",dung:"No, it isn't. It's on the table.",chinh:"table",doc:"no_table"}]}]},
// Bài 7
{ten:"Luyện nói 2: The tent is",phan:[
{ten:"Nghe và nói lại",kieu:"noi",cau:[
 {tranh:"tent_fence",nghe:"tent_near",lai:1,hoi:"Em nghe và nói lại nhé:",dung:"The tent is near the fence.",chinh:"tent",doc:"tent_near"}]},
{ten:"Nhìn tranh và nói",kieu:"noi",cau:[
 {tranh:"tent_fence",hoi:"Em nhìn tranh và nói:",dung:"The tent is near the fence.",chinh:"tent",doc:"tent_near"},
 {tranh:"blanket_tent",hoi:"Em nhìn tranh và nói:",dung:"The blanket is in the tent.",chinh:"blanket",doc:"blanket_in"},
 {tranh:"teapot_table",hoi:"Em nhìn tranh và nói:",dung:"The teapot is on the table.",chinh:"teapot",doc:"teapot_on"}]}]}
]}};
