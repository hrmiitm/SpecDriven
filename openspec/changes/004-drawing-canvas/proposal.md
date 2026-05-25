# Change 004: Drawing Canvas

## Status: ARCHIVED ✅

## Proposal

### Goal
Add a freehand drawing canvas with pen/eraser tools, color picker, and brush size control.

### Requirements
- Pen tool with configurable color and brush size
- Eraser tool (3x brush size for usability)
- Color picker for pen color
- Brush size slider (1-20px)
- Clear canvas button
- Touch device support
- Canvas content saved as PNG data URL

### Technical Approach
- HTML5 Canvas API with 2d context
- Mouse and touch event listeners
- `globalCompositeOperation` for eraser (`destination-out`)
- `canvas.toDataURL()` for serialization

### Success Criteria
- Smooth drawing on mouse and touch
- Eraser removes drawn content
- Color and size controls work in real-time
- Drawings persist after page switch and reload
