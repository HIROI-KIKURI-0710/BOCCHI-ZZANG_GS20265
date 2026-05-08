
let x = 200;
let y = 200;
let d  = 100;

function setup() {
  createCanvas(400, 400);   // 캔버스 사이트
  background(150, 150, 0, 0.8);
  frameRate(100)
}

function draw() {
  //background(100, 150, 0);      // 캔버스 바탕 색상. 인자1개(흑백), 인자3개(RGB), 인자4개(RGBA) 
  
  //circle(x, y, d);
  circle(mouseX, mouseY, d)
  
}