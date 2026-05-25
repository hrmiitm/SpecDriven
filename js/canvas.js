/**
 * canvas.js — Drawing Canvas
 * 
 * Spec Reference: openspec/specs/canvas/spec.md
 * Change History: openspec/changes/004-drawing-canvas/
 * 
 * Implements the Canvas module with pen/eraser tools, color/size controls,
 * touch support, and data persistence as specified in the canvas spec.
 */

const Canvas = (() => {
    let canvas = null;
    let ctx = null;
    let isDrawing = false;
    let currentTool = 'pen';  // spec: canvas/spec.md#tools
    let penColor = '#6C63FF';
    let brushSize = 3;        // spec: canvas/spec.md#controls default
    let lastX = 0;
    let lastY = 0;

    function init() {
        canvas = document.getElementById('draw-canvas');
        ctx = canvas.getContext('2d');

        // Tool switching — ref canvas/spec.md#tools
        document.getElementById('pen-tool').addEventListener('click', () => {
            currentTool = 'pen';
            document.getElementById('pen-tool').classList.add('active');
            document.getElementById('eraser-tool').classList.remove('active');
        });

        document.getElementById('eraser-tool').addEventListener('click', () => {
            currentTool = 'eraser';
            document.getElementById('eraser-tool').classList.add('active');
            document.getElementById('pen-tool').classList.remove('active');
        });

        // Controls — ref canvas/spec.md#controls
        document.getElementById('pen-color').addEventListener('input', (e) => {
            penColor = e.target.value;
        });

        const brushInput = document.getElementById('brush-size');
        brushInput.addEventListener('input', (e) => {
            brushSize = parseInt(e.target.value);
            document.getElementById('brush-size-val').textContent = brushSize + 'px';
        });

        document.getElementById('clear-canvas-btn').addEventListener('click', () => {
            clearCanvas();
            Editor.markDirty();
        });

        // Drawing mechanics — ref canvas/spec.md#drawing-mechanics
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

    // Resize — ref canvas/spec.md#resize-handling
    function resizeCanvas() {
        const parent = canvas.parentElement;
        const data = canvas.toDataURL();
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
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

        // Compositing per spec: pen=source-over, eraser=destination-out
        if (currentTool === 'eraser') {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.strokeStyle = 'rgba(0,0,0,1)';
            ctx.lineWidth = brushSize * 3;  // spec: eraser 3x brush size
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

    function endDraw() { isDrawing = false; }

    function clearCanvas() {
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    // Data persistence — ref canvas/spec.md#data-persistence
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

    function show() { canvas.classList.remove('hidden'); resizeCanvas(); }
    function hide() { canvas.classList.add('hidden'); }

    return { init, show, hide, getDrawingData, loadDrawing, resizeCanvas, clearCanvas };
})();
