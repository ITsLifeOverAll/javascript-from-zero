
const title = document.getElementById('title');

if (title) {
  console.log('Title element:', title); 
  
  title.textContent = 'Hello, DOM!';
}

const items = document.getElementsByClassName('item');
// getElementsByClassName() 傳回的是一個 HTMLCollection，類似陣列但不是陣列，所以不能直接使用陣列方法。

const itemNames = Array.from(items).map(item => item.textContent);
console.log('Item names:', itemNames);

// querySelector() 和 querySelectorAll() 是更現代的 DOM 查詢方法，使用 CSS 選擇器語法，返回的是元素或元素列表。

const firstItem = document.querySelector('.item');
if (!!firstItem) console.log('First item:', firstItem.textContent); 

const allItems = document.querySelectorAll('.item');
const allItemNames = Array.from(allItems).map(item => item.textContent);
console.log('All item names:', allItemNames);

console.log('allItems:', allItems);
