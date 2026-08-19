/**
 * Thumbnail Generator (Jimp — pure JavaScript, no native deps)
 * ─────────────────────────────────────────────────────────────
 * Generates a styled title-card PNG for a video.
 * Returns a base64 data URL string (image/png).
 *
 * Design: dark gradient-ish background + simple grid lines + centred title text.
 *
 * NOTE: Jimp does not support custom TTF fonts without @jimp/plugin-print's
 * built-in bitmap font. We use Jimp's built-in bitmap fonts (SANS_16, SANS_32,
 * SANS_64) which are pre-loaded and work without any file system access.
 */

const Jimp = require('jimp');

const WIDTH  = 1280;
const HEIGHT = 720;

// Accent colour — amber / gold in RGBA hex (0xRRGGBBAA)
const ACCENT_COLOR    = 0xf59e0bff; // amber
const BG_COLOR        = 0x0d0d0dff; // near-black
const GRID_COLOR      = 0x1a1a1aff; // slightly lighter than bg
const WHITE           = 0xffffffff;
const TEXT_GRAY       = 0xaaaaaaff;

/**
 * Draw a filled rectangle on a Jimp image.
 */
const fillRect = (img, x, y, w, h, color) => {
  for (let px = x; px < x + w; px++) {
    for (let py = y; py < y + h; py++) {
      img.setPixelColor(color, px, py);
    }
  }
};

/**
 * Draw a horizontal line.
 */
const hLine = (img, x1, x2, y, color) => {
  for (let x = x1; x <= x2; x++) img.setPixelColor(color, x, y);
};

/**
 * Draw a vertical line.
 */
const vLine = (img, x, y1, y2, color) => {
  for (let y = y1; y <= y2; y++) img.setPixelColor(color, x, y);
};

/**
 * Draw a thick horizontal line (thickness lines stacked).
 */
const thickHLine = (img, x1, x2, y, color, thickness = 3) => {
  for (let t = 0; t < thickness; t++) hLine(img, x1, x2, y + t, color);
};

/**
 * Generate a thumbnail for a given video title.
 * @param {string} title
 * @returns {Promise<string>} base64 data URL
 */
const generateThumbnail = async (title = 'Untitled') => {
  // Create base image with background colour
  const img = new Jimp(WIDTH, HEIGHT, BG_COLOR);

  // ── Subtle grid overlay ────────────────────────────────────────────────────
  const gridSpacing = 80;
  for (let x = 0; x < WIDTH; x += gridSpacing) vLine(img, x, 0, HEIGHT - 1, GRID_COLOR);
  for (let y = 0; y < HEIGHT; y += gridSpacing) hLine(img, 0, WIDTH - 1, y, GRID_COLOR);

  // ── Top accent bar ─────────────────────────────────────────────────────────
  thickHLine(img, 0, WIDTH - 1, 0, ACCENT_COLOR, 5);

  // ── Bottom accent bar ──────────────────────────────────────────────────────
  thickHLine(img, 0, WIDTH - 1, HEIGHT - 5, ACCENT_COLOR, 5);

  // ── Left accent strip ──────────────────────────────────────────────────────
  fillRect(img, 0, 0, 8, HEIGHT, ACCENT_COLOR);

  // ── Corner bracket — top-left ──────────────────────────────────────────────
  const bLen = 60;
  thickHLine(img, 50, 50 + bLen, 50, ACCENT_COLOR, 3);
  for (let t = 0; t < 3; t++) vLine(img, 50 + t, 50, 50 + bLen, ACCENT_COLOR);

  // ── Corner bracket — bottom-right ─────────────────────────────────────────
  thickHLine(img, WIDTH - 50 - bLen, WIDTH - 50, HEIGHT - 52, ACCENT_COLOR, 3);
  for (let t = 0; t < 3; t++) vLine(img, WIDTH - 50 + t, HEIGHT - 50 - bLen, HEIGHT - 50, ACCENT_COLOR);

  // ── Divider line ───────────────────────────────────────────────────────────
  const divY = Math.floor(HEIGHT * 0.72);
  thickHLine(img, 80, WIDTH - 80, divY, ACCENT_COLOR, 2);

  // ── Load fonts ─────────────────────────────────────────────────────────────
  const [fontLarge, fontMed, fontSmall] = await Promise.all([
    Jimp.loadFont(Jimp.FONT_SANS_64_WHITE),
    Jimp.loadFont(Jimp.FONT_SANS_32_WHITE),
    Jimp.loadFont(Jimp.FONT_SANS_16_WHITE),
  ]);

  // ── Print title text ───────────────────────────────────────────────────────
  // Choose font size based on title length
  const font = title.length <= 20 ? fontLarge : title.length <= 40 ? fontMed : fontSmall;
  const titleUpper = title.toUpperCase();

  // Measure text width for horizontal centering
  const textW = Jimp.measureText(font, titleUpper);
  const textH = Jimp.measureTextHeight(font, titleUpper, WIDTH - 160);
  const textX = Math.max(80, Math.floor((WIDTH - textW) / 2));
  const textY = Math.floor((divY - textH) / 2);

  img.print(font, textX, textY, {
    text: titleUpper,
    alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER,
    alignmentY: Jimp.VERTICAL_ALIGN_MIDDLE,
  }, WIDTH - 160, divY - 40);

  // ── Credit line ────────────────────────────────────────────────────────────
  const creditText = 'VRUSHANT SHELDIYA  ·  VIDEO EDITOR';
  const creditW = Jimp.measureText(fontSmall, creditText);
  const creditX = Math.floor((WIDTH - creditW) / 2);
  img.print(fontSmall, creditX, divY + 20, creditText);

  // ── Export as base64 PNG ───────────────────────────────────────────────────
  const buffer = await img.getBufferAsync(Jimp.MIME_PNG);
  return `data:image/png;base64,${buffer.toString('base64')}`;
};

module.exports = { generateThumbnail };
