let canBubbleUp = true;

const body = document.body;
const title = document.querySelector('#title');
const clickMeButton = document.querySelector('#click-me');
const content = document.querySelector('#content');
const paragraph = document.querySelector('#paragraph');
const items = document.querySelector('#items');

// 切換 canBubbleUp 的值，是否允許事件冒泡，並在 console 中輸出目前的 canBubbleUp 狀態
if (clickMeButton) {
  clickMeButton.addEventListener('click', () => {
    canBubbleUp = !canBubbleUp;
    console.log(`canBubbleUp: ${canBubbleUp}`);
    // canBubbleUp 的值為 true, button 內容顯示 "事件冒泡已啟用"，否則顯示 "事件冒泡已禁用"
    if (canBubbleUp) {
      clickMeButton.textContent = '事件冒泡已啟用';
    } else {
      clickMeButton.textContent = '事件冒泡已禁用';
    }
  });
}

// 為 <ul id="items> > <li> 元素增加 click 事件監聽器，當點擊項目時，為它增加 strike through 樣式，或去除它的 strike through 樣式。
if (items) {
  items.addEventListener('click', (event) => {
    const clickedItem = event.target;
    if (clickedItem.tagName === 'LI') {
      clickedItem.style.textDecoration = clickedItem.style.textDecoration === 'line-through' ? 'none' : 'line-through';
    }

    // 如果 canBubbleUp 是 false，則停止事件冒泡
    if (!canBubbleUp) {
      event.stopPropagation();
    }
  });
}

// 為 content 元素增加 click 事件監聽器，當 <li> 元素被點擊時，會觸發 content 的 click 事件監聽器，並在 console 中輸出 "Content 被點擊了！"
if (content) {
  content.addEventListener('click', (event) => {
    // 如果是 <li> 元素被點擊，在 #paragraph 中增加 <p> 項目被點擊了！</p> 的內容
    if (event.target.tagName === 'LI') {
      const p = document.createElement('p');
      p.textContent = '項目被點擊了！';
      
      paragraph.appendChild(p);
    }
  });
}

