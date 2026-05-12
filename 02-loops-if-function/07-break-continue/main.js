// break 與 continue

for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break; // 跳出迴圈
    }
    console.log(i);
}
console.log("");

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let n of numbers) {
    if (n % 2 === 0) {
        continue;   // 跳過本次迴圈，繼續下一次迴圈
    }
    if (n > 7) {
        break;      // 跳出迴圈
    }
    console.log(n);
}
console.log("");

// break 與 continue 只能用在迴圈中，不能用在 if 敍述中
// 迴圈包括: for, while, do while