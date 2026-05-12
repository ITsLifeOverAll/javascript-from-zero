// switch 敘述用於多重條件判斷，根據不同的值執行不同的程式碼區塊

// 範例：根據星期幾輸出對應的訊息
const dayOfWeeks = [0, 1, 2, 3, 4, 5, 6, 7];    // 0: 星期日, 1: 星期一, ..., 6: 星期六

for (const day of dayOfWeeks) {
  switch (day) {
    case 0:
      console.log("今天是星期日");
      break;
    case 1:
      console.log("今天是星期一");
      break;
    case 2:
      console.log("今天是星期二");
      break;
    case 3:
      console.log("今天是星期三");
      break;
    case 4:
      console.log("今天是星期四");
      break;
    case 5:
      console.log("今天是星期五");
      break;
    case 6:
      console.log("今天是星期六");
      break;
  }
}
