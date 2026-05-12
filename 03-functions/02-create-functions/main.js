
let number = parseInt("123");

// 建立函數

function sayHello() {
  console.log("Hello!");
}

function greet(name) {
  console.log(`Hello, ${name}!`);
}

function greet(name, age) { 
  console.log(`Hello, ${name}! You are ${age} years old.`);
  // console.log(arguments.length);   // 這裡的 arguments 是一個類陣列物件，包含了傳入函數的所有參數
}
// 宣告的函數名稱相同，會被後面宣告的函數覆蓋掉，所以，greet(name) 這個函數就被 greet(name, age) 這個函數覆蓋掉了，
// 所以，我們只能呼叫 greet(name, age) 這個函數，呼叫不到 greet(name) 這個函數了。


function getCurrentDate() {
  let date = new Date();
  return date;
}

sayHello();
greet("Alice");
greet("Bob", 30);
let currentDate = getCurrentDate();
console.log("Current date is:", currentDate);
console.log('');

console.log('typeof sayHello:', typeof sayHello);
console.log('typeof greet:', typeof greet);
console.log('typeof getCurrentDate:', typeof getCurrentDate);
