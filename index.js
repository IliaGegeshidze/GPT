// 1.

const users = [
  { id: 1, name: "Ilia", age: 16, active: true },
  { id: 2, name: "Giorgi", age: 22, active: false },
  { id: 3, name: "Nika", age: 19, active: true },
  { id: 4, name: "Luka", age: 15, active: true },
  { id: 5, name: "Data", age: 25, active: false },
];

//  1. მიიღე მხოლოდ აქტიური მომხმარებლები.
// 2. დატოვე მხოლოდ ისინი, რომელთა ასაკიც 18 ან მეტია.
// 3. დააბრუნე მხოლოდ მათი სახელები.
// 4. გამოიყენე filter() და map().

// 1.

// const active = users.filter((user) => user.active === true);
// console.log(active);

// 2.

// const adults = users.filter((user) => user.age >= 18)
// console.log(adults)

// 3.

// const onlyNames = users.map((user) => user.name)
// console.log(onlyNames)
// რატომ გამოიყენებდი filter()-ს და არა forEach()-ს ამ ამოცანისთვის?

// რადგან filter() პირობის მიხედვიუთ ფილტრავს და აბრუნებს გაფილტრულ ობიექტების მასივს, ხოლო forEach გადაუვლიდა ყველა ობიექტს და სათითოდ გამოაკონსოლებდა

// 2.

// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("Promise");
// });

// console.log("End");

// 1. რა თანმიმდევრობით დაიბეჭდება შეტყობინებები?
// Start;
// End;
// Promise;
// Timeout;
// 2. რა არის Event Loop?

// Event Loop არის მექანიზმი, რომელიც ერთნაკადიან (single-threaded) JavaScript-ს საშუალებას აძლევს, ასინქრონული ოპერაციები (ტაიმერები, API-მოთხოვნები, DOM-ივენთები) ისე დაამუშაოს, რომ მთავარი კოდი არ გაიყინოს.

// 3. რა განსხვავებაა Microtask Queue-სა და Macrotask Queue-ს შორის?
// სტეკის გათავისუფლებისთანავე სრულად იცლება მიკროტასკების რიგი, შემდეგ სრულდება ერთი მაკროტასკი, საჭიროებისას ხდება რენდერი და პროცესი თავიდან მეორდება.
// 4. რატომ არ სრულდება setTimeout დაუყოვნებლივ?
// რადგანაც ის ასინქრონულია, და ასევე ჩვენ ვუწერთ დრის, რა დროში უნდა მოხდეს მისი შესრულება, მაგრამ ეს 0 არ შველის, რადგან ჩფვეულებრივი console.log ები უფროპ სწრაფია

// 3.

// let arr = [1, 2, 3, 2, 4, 5, 1];
// let duplicates = [];

// function findDuplicates(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
//         duplicates.push(arr[i]);
//       }
//     }
//   }
//   return duplicates;
// }

// console.log(findDuplicates(arr));

// 4.

// let arr = [12, 45, 7, 89, 23];

// function findLargest(arr) {
//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }

//   return max;
// }

// console.log(findLargest(arr));

// ამის timeCompxity არის 4

// 5.

// function calculate(n) {
//   if (n === 0) return 0;

//   return n + calculate(n - 1);
// }

// console.log(calculate(5));

// 1.

// შედეგია 15
// ფუნქცია იძახებს საკუთარ თავს შემცირებულ არგუმენტზე, სანამ არ მიაღწევს საბაზო პირობას (რომელიც აჩერებს გამოძახებებს), და შემდეგ პასუხები იკრიბება უკუსვლით Call Stack-იდან.

// Base Case აჩერებს რეკურსიას: როცა პირობა შესრულდება, ფუნქცია აღარ იძახებს საკუთარ თავს და აბრუნებს პირდაპირ (მზა) პასუხს, რითაც ხსნის Call Stack-ს.

// 4. იქნება infinitive loop