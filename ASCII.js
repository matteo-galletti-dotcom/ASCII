const elementsY = 30;

var charset = "▟╾▒▉░▚▖▗▘";

let font;

function preload(){
  font = loadFont("IBMPlexMono-Bold.ttf");
  
}

function setup() {
  createCanvas(700, 700);
}

function draw() {
  background(255);

  var elements = 10;
  fill(0, 0, 255);
  noStroke();
  
  textFont(font);
  textAlign(CENTER,CENTER);
  textSize(height/elementsY);

  for (let y = 0; y < elementsY+1; y++) {
    for (let x = 0; x < charset.length+1; x++) {
      
      let posY = map(y, 0, elementsY, 0, height);
      let magX = map(sin(radians(posY+frameCount)),-1,1,-width*0.3,200);
      let posX = map(x,0,charset.length, -magX, magX);
      
      let selector = x;
      
      push();
      translate(width / 2 + posX, posY);
      text(charset[selector],0,0);
      pop();
    }
  }
}