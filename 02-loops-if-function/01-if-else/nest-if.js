// 巢狀 if 敍述

const isLoggedIn = true;
const isVip = false;

if (isLoggedIn) {
  if (isVip) {
    console.log("歡迎進入 VIP 專區");
  } else {
    console.log("你不是 VIP，歡迎申請加入 VIP");
  }
} else {
  console.log("請先登入");
}
console.log('');

// 由於巢狀 if 會讓程式碼變得很難閱讀，所以，我們經常會寫成逐步判斷方式，來避免巢狀 if 的問題：

if (!isLoggedIn) {
  console.log("請先登入");
}
else if (isVip) {
  console.log("歡迎進入 VIP 專區");
} else {
  console.log("你不是 VIP，歡迎申請加入 VIP");
}
console.log('');

