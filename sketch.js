let font;
const ROWS = 13;
const CENTER = Math.floor(ROWS / 2);
const TEXT = 'SEE ME';

let progress = 0;      
let targeting = false; 

function preload() {
  font = loadFont('PixelifySans-Medium.ttf');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  document.body.style.margin = '0';
  document.body.style.background = '#f0ebe3';
  document.body.style.overflow = 'hidden';
}

function mousePressed() {
  targeting = true;
}

function mouseReleased() {
  targeting = false;
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function draw() {
  const target = targeting ? 1 : 0;
  progress = lerp(progress, target, 0.05);

  const eased = easeInOut(progress);

  background('#f0ebe3');
  textFont(font);
  textAlign(LEFT, BASELINE);

  const centerSize = height * 0.12;
  const minSize = height / (ROWS * 1.1);
  const maxSize = height / (ROWS * 0.55);
  const lineH = height / ROWS;
  const padding = width * 0.08;

  for (let i = 0; i < ROWS; i++) {
    const distFromCenter = i - CENTER;
    const absDist = abs(distFromCenter);
    const t = i / (ROWS - 1); 

    const finalSize = lerp(minSize, maxSize, t);
    const size = lerp(centerSize, finalSize, eased);

    const finalY = lineH * i + lineH * 0.85;
    const centerY = height / 2 + centerSize * 0.35;
    const rowY = lerp(centerY, finalY, eased);

    const skew = (t * 0.35 + eased * t * 0.35) * eased;

    let opacity;
    if (absDist === 0) {
      opacity = 1;
    } else {
      const appearThreshold = (absDist / CENTER) * 0.5;
      opacity = constrain(map(eased, appearThreshold, appearThreshold + 0.3, 0, 1), 0, 1);
    }

    if (opacity <= 0) continue;

    const strokeW = t * eased * 2.5;

    push();
    translate(0, rowY);
    applyMatrix(1, 0, -skew, 1 - t * 0.06 * eased, 0, 0);

    textSize(size);
    drawingContext.globalAlpha = opacity;

    fill(17);
    noStroke();
    text(TEXT, padding, 0);

    if (strokeW > 0.3) {
      stroke(17);
      strokeWeight(strokeW);
      strokeJoin(ROUND);
      text(TEXT, padding, 0);
    }

    drawingContext.globalAlpha = 1;
    pop();
  }

  if (progress < 0.05) {
    fill(17);
    noStroke();
    textSize(14);
    textAlign(CENTER, CENTER);
    drawingContext.globalAlpha = map(progress, 0, 0.05, 1, 0);
    text('hold to reveal', width / 2, height - 40);
    drawingContext.globalAlpha = 1;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}