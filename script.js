const panel = document.querySelector('.panel');

if (panel) {
  panel.addEventListener('mousemove', (event) => {
    const rect = panel.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rx = ((y / rect.height) - 0.5) * -5;
    const ry = ((x / rect.width) - 0.5) * 5;

    panel.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
    panel.style.setProperty('--my', `${(y / rect.height) * 100}%`);
    panel.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });

  panel.addEventListener('mouseleave', () => {
    panel.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    panel.style.setProperty('--mx', '50%');
    panel.style.setProperty('--my', '50%');
  });
}
