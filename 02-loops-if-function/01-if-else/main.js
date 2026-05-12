// if, if-else, 巢狀 if-else 敍述

let isActive = true;
if (isActive) {
    console.log("Active");
}
console.log("");

let itemCount = 5;
if (itemCount === 0) {
    console.log("購物車沒有商品");
} else {
    console.log(`購物車有 ${itemCount} 件商品`);
}
console.log("");

let score = 85;
if (score >= 90) {
    console.log("優等");
} else if (score >= 80) {
    console.log("甲等");
} else if (score >= 70) {
    console.log("乙等");
} else if (score >= 60) {
    console.log("丙等");
} else {
    console.log("不及格");
}
console.log("");

if (score >= "70") {
    console.log("分數是 70 或以上");
}
console.log("");