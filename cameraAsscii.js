// Super-dense ASCII characters, from lightest to darkest
const density = "                     .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$¶§∞°•·";

let video;
let w = 64;  // ASCII grid width
let h = 48;  // ASCII grid height
let cellW, cellH;

function setup() {
  createCanvas(640, 480);
  background(0);

  video = createCapture(VIDEO);
  video.size(w, h);
  video.hide();

  textFont('Courier');
  textSize(10); // smaller font for more detail
  fill(255); // white letters
  textAlign(LEFT, TOP);

  cellW = width / w;
  cellH = height / h;
}

function draw() {
  background(0); // black background

  video.loadPixels();
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const idx = (i + j * w) * 4;
      const r = video.pixels[idx];
      const g = video.pixels[idx + 1];
      const b = video.pixels[idx + 2];
      const avg = (r + g + b) / 3;

      // Map brightness to density index
      const charIndex = floor(map(avg, 0, 255, 0, density.length - 1));
      const c = density.charAt(charIndex);

      text(c, i * cellW, j * cellH);
    }
  }
}
