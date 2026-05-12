
const button = document.querySelector('#click-me');

if (button) {
  button.addEventListener('click',
     (event) => {
    console.log('按鈕被點擊了！', event);
    console.log(event.target);      // 認識觸發事件的元素
    alert('按鈕被點擊了！');
  }
);
}
