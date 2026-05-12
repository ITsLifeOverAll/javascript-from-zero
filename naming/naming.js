// 變數命名
const firstName = 'Alice';
const totalPrice = 99.99;
const emailAddress = 'alice@example.com';

// 邏輯變數命名
// 通常使用 is、has、can 等前綴來表示布林值
const isLoggedIn = true;
const hasError = false;
const isAdmin = false;

// 函數命名
// 函數名稱應該清晰描述其功能，通常使用動詞開頭
function getUserName() {}

function calculateTotalPrice() {}

function sendEmail() {}

// 常數命名
const PI = 3.14159;
const MAX_USERS = 1000;
const API_URL = 'https://api.example.com';

// 物件屬性命名
const user = {
  firstName: "John",   // 使用駝峰式命名法
  lastName: "Smith",
  isAdmin: true
};

// 類別命名，通常使用 PascalCase
class UserService {}

class OrderManager {}

// 命名應該表達意義，而不是型別
// 錯誤的命名
const data = 'Alice';           // 不清楚 data 是什麼
let arr = [1, 2, 3];            // 不清楚 arr 是什麼
let obj = { name: 'Alice' };    // 不清楚 obj 是什麼

// 正確的命名, 清楚表達變數的意義
const userName = 'Alice';         // 清楚表達這是使用者名稱
const userList = ['Alice', 'Bob', 'Charlie'];     // 清楚表達這是一個使用者列表
const userProfile = { name: 'Alice', age: 30 };   // 清楚表達這是一個使用者資料物件

// 檔案命名，通常使用小寫字母和連字符
// 例如：user-service.js、order-manager.js
