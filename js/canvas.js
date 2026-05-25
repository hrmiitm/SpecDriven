/**
 * canvas.js - Drawing Canvas
 * Provides freehand drawing, eraser, color picker, and brush size.
 * Saves drawings as base64 data URLs.
 * Vibe coded with AI assistance.
 */

const Canvas = (() => {
    let canvas = null;
    let ctx = null;
    let isDrawing = false;
    let currentTool = 'pen';
    let penColor = '#6C63FF';
    let brushSize = 3;
    let lastX = 0;
    let lastY = 0;

    function init() {
        canvas = document.getElementById('draw-canvas');
        ctx = canvas.getContext('2d');

        // Pen tool
        document.getElementById('pen-tool').addEventListener('click', () => {
            currentTool = 'pen';
            document.getElementById('pen-tool').classList.add('active');
            document.getElementById('eraser-tool').classList.remove('active');
        });

        // Eraser tool
        document.getElementById('eraser-tool').addEventListener('click', () => {
            currentTool = 'eraser';
            document.getElementById('eraser-tool').classList.add('active');
            document.getElementById('pen-tool').classList.remove('active');
        });

        // Color picker
        document.getElementById('pen-color').addEventListener('input', (e) => {
            penColor = e.target.value;
        });

        // Brush size
        const brushInput = document.getElementById('brush-size');
        brushInput.addEventListener('input', (e) => {
            brushSize = parseInt(e.target.value);
            document.getElementById('brush-size-val').textContent = brushSize + 'px';
        });

        // Clear canvas
        document.getElementById('clear-canvas-btn').addEventListener('click', () => {
            clearCanvas();
            Editor.markDirty();
        });

        // Drawing events
        canvas.addEventListener('mousedown', startDraw);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', endDraw);
        canvas.addEventListener('mouseout', endDraw);

        // Touch support
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            startDraw({ offsetX: touch.clientX - rect.left, offsetY: touch.clientY - rect.top });
        });
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            draw({ offsetX: touch.clientX - rect.left, offsetY: touch.clientY - rect.top });
        });
        canvas.addEventListener('touchend', endDraw);
    }

    function resizeCanvas() {
        const parent = canvas.parentElement;
        const data = canvas.toDataURL();
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;

        // Restore content after resize
        if (data && data !== 'data:,') {
            const img = new Image();
            img.onload = () => ctx.drawImage(img, 0, 0);
            img.src = data;
        }
    }

    function startDraw(e) {
        isDrawing = true;
        lastX = e.offsetX;
        lastY = e.offsetY;
    }

    function draw(e) {
        if (!isDrawing) return;

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(e.offsetX, e.offsetY);

        if (currentTool === 'eraser') {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.strokeStyle = 'rgba(0,0,0,1)';
            ctx.lineWidth = brushSize * 3;
        } else {
            ctx.globalCompositeOperation = 'source-over';
            ctx.strokeStyle = penColor;
            ctx.lineWidth = brushSize;
        }

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        lastX = e.offsetX;
        lastY = e.offsetY;
        Editor.markDirty();
    }

    function endDraw() {
        isDrawing = false;
    }

    function clearCanvas() {
        if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    function getDrawingData() {
        if (!canvas) return null;
        return canvas.toDataURL('image/png');
    }

    function loadDrawing(dataUrl) {
        if (!canvas || !ctx) return;
        resizeCanvas();
        clearCanvas();

        if (dataUrl && dataUrl !== 'data:,') {
            const img = new Image();
            img.onload = () => ctx.drawImage(img, 0, 0);
            img.src = dataUrl;
        }
    }

    function show() {
        canvas.classList.remove('hidden');
        resizeCanvas();
    }

    function hide() {
        canvas.classList.add('hidden');
    }

    return { init, show, hide, getDrawingData, loadDrawing, resizeCanvas, clearCanvas };
})();
