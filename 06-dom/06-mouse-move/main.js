const mousePositionEl = document.querySelector('#mouse-position');

document.addEventListener('mousemove', (event) => {
  const { clientX, clientY } = event;
  mousePositionEl.textContent = `滑鼠位置 (X, Y): (${clientX}, ${clientY})`;
});
