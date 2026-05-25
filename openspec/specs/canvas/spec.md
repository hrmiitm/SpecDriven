# Drawing Canvas Spec

## Overview
The canvas provides freehand drawing capabilities using the HTML5 Canvas API. Managed by the `Canvas` module.

## Tools
| Tool | Behavior |
|------|----------|
| Pen | Draws with selected color and brush size. `source-over` compositing. |
| Eraser | Removes pixels. `destination-out` compositing. Brush size × 3. |

## Controls
| Control | Type | Default | Range |
|---------|------|---------|-------|
| Pen Color | Color input | #6C63FF | Any hex color |
| Brush Size | Range slider | 3px | 1-20px |
| Clear Canvas | Button | — | Clears entire canvas |

## Drawing Mechanics
- Mouse events: `mousedown` (start), `mousemove` (draw), `mouseup`/`mouseout` (end)
- Touch events: `touchstart`, `touchmove`, `touchend` (with `preventDefault`)
- Line cap: round
- Line join: round
- Each stroke triggers `Editor.markDirty()` for auto-save

## Data Persistence
- Canvas content serialized via `canvas.toDataURL('image/png')`
- Stored in page record as `drawing` field
- On load: create Image from data URL, draw onto canvas

## Resize Handling
- On window resize (if canvas visible): save content → resize → restore content
- Canvas dimensions match parent container
