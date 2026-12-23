const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const { sin, cos, PI } = Math;
const titles = ['Flux', 'Bloom', 'Orbit'];
let current = 0;

// Sweep a changing elliptical cross-section around a tilted loop.
function draw(index) {
  const curves = [];
  let left = Infinity, right = -Infinity, topY = Infinity, bottom = -Infinity;
  for (let i = 0; i < 310; i++) {
    const t = i * 2 * PI / 310;
    const curve = new Path2D();
    const twist = [1.5*t + .6, 2.5*t, t][index];
    const radius = [1, 1 + .18*cos(5*t), 1][index];
    const wave = [.34*sin(2*t+.6), .22*sin(5*t), .5*sin(3*t)][index];
    for (let j = 0; j <= 150; j++) {
      const a = j * 2 * PI / 150;
      const u = .62*cos(a), v = .23*sin(a);
      const r = radius + u*cos(twist) - v*sin(twist);
      const z = wave + u*sin(twist) + v*cos(twist);
      const x = r*cos(t), y = r*sin(t)*.66 + z*.75;
      const X = x*.94 + y*.34, Y = y*.94 - x*.34;
      left = Math.min(left,X); right = Math.max(right,X);
      topY = Math.min(topY,Y); bottom = Math.max(bottom,Y);
      curve.lineTo(X,Y);
    }
    curves.push(curve);
  }
  ctx.resetTransform();
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.scale(1610/(right-left),1080/(bottom-topY));
  ctx.translate(-left + .044*(right-left), -topY + .055*(bottom-topY));
  ctx.lineWidth = .003;
  ctx.strokeStyle = 'rgba(255,75,12,.72)';
  for (const curve of curves) ctx.stroke(curve);
  document.querySelector('#label').textContent = 'Fig. 0' + (index+1) + ' — ' + titles[index];
}
document.querySelectorAll('figcaption button').forEach((button,i) => {
  button.onclick = () => {
    current = (current + (i ? 1 : -1) + titles.length) % titles.length;
    draw(current);
  };
});
document.querySelector('.about').onclick = () => document.querySelector('dialog').showModal();
draw(current);
