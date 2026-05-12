
// for 迴圈

for (let i = 0; i < 5; i++) {
    console.log(i);
}
console.log('');

// 反向迴圈
for (let i = 5; i > 0; i--) {
    console.log(i);
}
console.log('');

let myName = "John";

for (let i = 0; i < myName.length; i++) {
    console.log(myName[i]);
}
console.log('');

for (const c of myName) {   // c 是 myName 的每個字元
    console.log(c);
}
console.log('');

for (const c in myName) {   // c 是 myName 的每個索引
    console.log(c);
}
console.log('');

