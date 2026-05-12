
const paragraphs = document.querySelectorAll('body p');

paragraphs.forEach(p => {
  p.style.backgroundColor = '#f0f0f0';
});

const directParagraphs = document.querySelectorAll('body > p');

directParagraphs.forEach(p => {
  p.style.border = '1px solid blue';
});

// querySelector() 和 querySelectorAll() 都接受 CSS 選擇器作為參數，可以選擇特定的元素或元素集合。
// querySelector() 會返回第一個匹配的元素，而 querySelectorAll() 會返回所有匹配的元素集合（NodeList）。
const special = document.querySelector('#content .choosed');
if (special) {
  special.style.fontSize = '24px';
  special.style.color = 'orange';
}

