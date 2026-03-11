let pointsA = []; 
let pointsB = []; 
let t = 0;        
let speed = 0.005; 

function setup() {
  createCanvas(600, 400);
  
  pointsA = [
    {x: 100, y: 100}, 
    {x: -100, y: 100}, 
    {x: -100, y: -100}, 
    {x: 100, y: -100}  
  ];

  pointsB = [
    {x: 500, y: -200}, 
    {x: 400, y: 300}, 
    {x: 400, y: 0},    
    {x: 300, y: -200}  
  ];
}

function draw() {
  background(240); 
  translate(width / 4, height / 2); 
  
  strokeWeight(2);
  
  stroke(0, 0, 255, 50); 
  drawShape(pointsA);
  
  stroke(255, 0, 0, 50);
  drawShape(pointsB);

  stroke(0, 150, 0); 
  strokeWeight(3);
  beginShape();
  for (let i = 0; i < pointsA.length; i++) {
    let interX = lerp(pointsA[i].x, pointsB[i].x, t);
    let interY = lerp(pointsA[i].y, pointsB[i].y, t);
    vertex(interX, interY);
    
    line(pointsA[i].x, pointsA[i].y, pointsB[i].x, pointsB[i].y);
  }
  endShape(CLOSE);

  t += speed;
  if (t > 1 || t < 0) speed *= -1; 
  
  resetMatrix();
  fill(0);
  noStroke();
  text("Interpolation Factor (t): " + nf(t, 1, 2), 20, 20);
}

function drawShape(points) {
  noFill();
  beginShape();
  for (let p of points) {
    vertex(p.x, p.y);
  }
  endShape(CLOSE);
}