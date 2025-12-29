# ASCII Character Display

Animated horizontal wave of Unicode characters.

<img width="2000" height="2000" alt="ascii-000004" src="https://github.com/user-attachments/assets/9f547523-9c76-4a2a-b4c2-d1b7f8786e99" />


## Requirements

- [Processing 3.x or later](https://processing.org/)
- [IBM Plex Mono font file](https://fonts.google.com/specimen/IBM+Plex+Mono)

## Installation

1. Clone or download this repository
2. Place the font file in the `data` folder
3. Open the `.pde` file in Processing
4. Run the sketch

## How it Works

The sketch displays Unicode block characters in rows. Each row oscillates horizontally based on a sine wave animation, creating a flowing wave effect across the canvas.

## Configuration

Adjust these variables in the code to customize the output:

- `elementsY` — number of rows (default: 30)
- `charset` — Unicode character palette
- Wave amplitude multipliers (0.3, 200) — adjust wave height and width
- `textSize` — character size relative to canvas height

## License

MIT
