// ===================== MATRIX RAIN =====================
const canvas = document.getElementById('matrixCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const chars = '01アイウエオカキクケコRSAabcdefpqnφeEKUBmod×÷≡≥≤∑∏√';
  const fontSize = 13;
  const cols = Math.floor(canvas.width / fontSize);
  const drops = Array(cols).fill(0).map(() => Math.random() * -100);

  function draw() {
    ctx.fillStyle = 'rgba(10, 13, 15, 0.04)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px "Space Mono", monospace`;

    drops.forEach((y, i) => {
      const text = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;

      // Color gradient: top cyan, bottom purple
      const progress = (y * fontSize) / canvas.height;
      if (progress < 0.5) {
        ctx.fillStyle = `rgba(0, 229, 255, ${0.3 + progress * 0.4})`;
      } else {
        ctx.fillStyle = `rgba(124, 58, 237, ${0.3 + (1 - progress) * 0.3})`;
      }

      ctx.fillText(text, x, y * fontSize);

      if (y * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += 0.5;
    });
  }

  setInterval(draw, 40);

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}
