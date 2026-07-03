//  Q1
 console.log(parseInt("123") + 7);
//  ------------------------------------------- //
// Q2
function checkFalsy(value) {
  return !value ? "Invalid" : "Valid";
}

console.log(checkFalsy(0));
// --------------------------------------------//
// Q3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}
// --------------------------------------------//
// Q4
{
const arr = [1, 2, 3, 4, 5];
const evens = arr.filter(n => n % 2 === 0);
console.log(evens);
}
// -------------------------------------------//
// Q5
const a = [1, 2, 3];
const b = [4, 5, 6];

const merged = [...a, ...b];
console.log(merged);
// -----------------------------------------//
// Q6
function getDay(num) {
  switch (num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid";
  }
}

console.log(getDay(2));
// ------------------------------------------//
// Q7
{
const arr = ["a", "ab", "abc"];
const lengths = arr.map(str => str.length);
console.log(lengths);
}
// ----------------------------------------//
// Q8
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) return "Divisible by both";
  return "Not divisible by both";
}

console.log(checkDivisible(15));
// -------------------------------------//
// Q9
const square = (n) => n * n;
console.log(square(5));
// ------------------------------------//
// Q10
function formatPerson(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}

console.log(formatPerson({ name: "John", age: 25 }));
// ------------------------------------//
// Q11
function sum(...nums) {
  return nums.reduce((acc, curr) => acc + curr, 0);
}

console.log(sum(1, 2, 3, 4, 5));
// -----------------------------------//
// Q12
function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

delayedSuccess().then(console.log);
// ---------------------------------//
// Q13
function findLargest(arr) {
  return Math.max(...arr);
}

console.log(findLargest([1, 3, 7, 2, 4]));
// ---------------------------------//
// Q14
function getKeys(obj) {
  return Object.keys(obj);
}

console.log(getKeys({ name: "John", age: 30 }));
// ---------------------------------//
// Q15
function splitWords(str) {
  return str.split(" ");
}

console.log(splitWords("The quick brown fox"));
// --------------------------------------------------------//
 


// Essay Questions//
// for each
//    بسرعه array  بتستخدمها لو عاوزه امر علي   break,continuo  علي كل العناصرمنغير ما تستخدم function بتنفذ ال  arrayعلي ال method هي 
// for...of
//   loop بستخدمها لو محتاج اتحكم ف ال   break,continue   قابله للتكرار ممكن تستخدم ال  string,array وبتشغل علي  loop هي 

// ----------------------------------------------------------//
// Hoisting
//  TDZ بترفع لكن let ,const  اما ال undifine بترفع النتغير ويبقي  VARمثلا scope ترفع المتغيرات  لاعلي ال  javaScript يعني ال  
// Temporal dead zone TDZ
// قبل ما اعرفهم  let ,const دي معنها مينفعش استخدم ال 
// ----------------------------------------------------------//
// ==
//يقارن القيم بس  ومش مهم النوع 
// ===
// بيقارن القيم +النوع 
// ------------------------------------------------------------//
// try-catch & async importance
//  وبيتعامل مع الأخطاء بدون توقف البرنامج async مهم جدًا لأنه يمنع crash في الـ promises أو  try-catch يستخدم لمعالجة الأخطاء بدل ما البرنامج يوقف
// --------------------------------------------------------//
// Type Conversion
// يدوي أنت اللي بتحول النوع بنفسك
// Type Coercion
//       بتحول النوع تلقائيًJavaScript  تلقائي  