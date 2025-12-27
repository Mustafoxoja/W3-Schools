// 1. foydalanuvchi abdullohni malumotlari ni yarating yaratgan malumotlarni oziga tenglab id va ismini ko'rsating
// let user = { name: "abdulloh", age: 7, lang: "uzbek", id: 1 };
// let { name, age, lang, id } = user;
// console.log(name, id);

// 2.ixtiyoriy 4 ta qiymat oling, va uni ozgaruvchiga tenglab, o'sha qiymatlarni ildizga chiqaring va standart yaxlitlang
// let number = [29, 48, 67, 98];
// let [a, b, c, d] = number;
// console.log(Math.round(Math.sqrt(a, b, c, d)));

// 3.2 ta ozgaruvchi, birida viloyat nomlari birida ismlar har biriga 3 tadan. 2 lasini shunday qilingki natijada 1 qatorda bo'lsin
// let bar = ["abdujalil", "asliddin", "bahora"];
// let bar1 = ["qashqadaryo", "sirdaryo", "daryo"];
// let result = [...bar, ...bar1];
// console.log(result);

// 4.

function number(...num) {
  return number.reduce((a, b) => a % b === 0);
}
number(15, 17, 54, 98, 43);
