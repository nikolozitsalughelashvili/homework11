//https://github.com/nikolozitsalughelashvili/homework11.git
//control
console.log(1);
// დავალება 1:
// შექმენით ობიექტი key-ების სახელებით 1-დან 12-მდე და თვეების დასახელებების მნიშვნელობებით. მიღებული ობიექტი კონსოლზე გამოიტანეთ.
// შესრულება:
// const month = {};
// for (let i = 1; i <= 12; i++) {
//   const date = new Date(2024, i - 1, 1);
//   month[i] = date.toLocaleString("ka-GE", { month: "long" });
// }
// console.log(month);

// დავალება 2:
// შექმენით ობიექტი person, რომლის გასაღებები იქნება 'სახელი', 'გვარი' და 'გენდერი'. მათი მნიშვნელობები თქვენ თვითონ განსაზღვრეთ. ეკრანზე გამოიტანეთ სახელი გვარის და გენდერის მნიშვნელობები ერთ სტრინგში. სიტყვები ერთმანეთს დააცილეთ და გენდერი ფრჩხილებში ჩასვით. მაგ: 'ნატო შონია (მდედრობითი)'
// შესრულება:
// const person = {
//   firstName: "ნატო",
//   lastName: "შონია",
//   gender: "მდედრობითი",
// };
// console.log(
//   person.firstName + " " + person.lastName + " (" + person.gender + ")",
// );

// დავალება 3:
// შექმენით ობიექტი date, რომლის გასაღებები იქნება day, month და year. მათ მნიშვნელობებად მიმდინარე თარიღი განსაზღვრეთ. ეკრანზე გამოიტანეთ ეს თარიღი.
// შესრულება:
// const d = new Date();

// const date = {
//   day: d.getDate(),
//   month: d.getMonth() + 1,
//   year: d.getFullYear(),
// };

// console.log(date.day+"."+date.month+"."+date.year);

// დავალება 4:
// მოცემულია ობიექტი car. კონსოლზე გამოიტანეთ ამ ობიექტის მწარმოებელი (manufacturer) და ფერი.
// const  car = {
//       model: {
//               manufacturer: "BMW",
//               mark: "X6"
//       }
//       color: "black",
//       is_left_hand_drive: false
//       number_of_doors: 5
//  };
//შესრულება:
// const  car = {
//       model: {
//               manufacturer: "BMW",
//               mark: "X6"
//       },
//       color: "black",
//       is_left_hand_drive: false ,
//       number_of_doors: 5
//  };
//  console.log(car.model.manufacturer+" "+car.color)

//  დავალება 5:
// წინა დავალებაში მოცემული car ობიექტის ფერი შეცვალეთ "white"-თი, ხოლო მარჯვენასაჭიანობა შეცვალეთ მარცხენასაჭიანობით.
// შესრულება:
// const  car = {
//       model: {
//               manufacturer: "BMW",
//               mark: "X6"
//       },
//       color: "black",
//       is_left_hand_drive: false ,
//       number_of_doors: 5
//  };
// car.color = "white"
// car.is_left_hand_drive=true;

//  console.log(car.color + " " + car.is_left_hand_drive);

//  დავალება 6:
// მოცემულია ობიექტი book. კონსოლზე ჯერ გამოიტანეთ ამ ობიექტის გასაღებების მასივი, შემდეგ ამ ობიექტის მნიშვნელობების მასივი.

// const  book = {
// title: "JavaScript: The Definitive Guide",
// author:  "David Flanagan",
// publisher: "O'Reilly Media"
// year_of_publication: 2011
// };
// შესრულება:
// const book = {
//   title: "JavaScript: The Definitive Guide",
//   author: "David Flanagan",
//   publisher: "O'Reilly Media",
//   year_of_publication: 2011,
// };
// console.log(Object.keys(book));
// console.log(Object.values(book));

// დავალება 7:
// მოცემულია ორი ობიექტი book და year. ოპერატორი ... spread–ის საშუალებით გააერთიანეთ ეს ორი ობიექტი ერთ ობიექტში mergeBook –ში და გამოიტანეთ კონსოლზე.
// const  book = {
// title: "JavaScript: The Definitive Guide",
// author: "David Flanagan"
// };
// const  year = {
// year_of_publication: 2011
// };
// შესრულება:

// const book = {
//   title: "JavaScript: The Definitive Guide",
//   author: "David Flanagan",
// };
// const year = {
//   year_of_publication: 2011,
// };
// const mergeBook = { ...book, ...year };
// console.log(mergeBook);
