const title = document.getElementById('title');
console.log('Title element:', title); 

// title.textContent = '我們的 Javascript 程式 - DOM 操作';
// title.style.color = 'blue';
// title.style.fontSize = '24px';

const content = document.getElementById('content');
content.innerHTML = '<p>這是動態添加的內容。</p>';