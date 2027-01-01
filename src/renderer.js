const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let isDrawing = false; // base condition. nothing happens till u click shii
let lastX=0;
let lastY=0;

canvas.addEventListener('pointerdown', (e)=>{
    isDrawing = true;
    lastX = e.offsetX;
    lastY = e.offsetY;
    ctx.beginPath();
    ctx.arc(lastX, lastY, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = 'black';
    ctx.fill();
});

window.addEventListener('pointerup', (e)=>{
    isDrawing = false; // now iz false
});

canvas.addEventListener('pointermove', (e)=>{
    if(!isDrawing) return;
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();
    lastX = e.offsetX;
    lastY = e.offsetY;
});