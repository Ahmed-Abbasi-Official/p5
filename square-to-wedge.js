let pointsA = []; // Square coordinates
let pointsB = []; // Wedge coordinates
let t = 0;        // Interpolation factor (0 to 1)
let speed = 0.005; // Animation ki raftaar

function setup() {
  createCanvas(600, 400);
  
  // 1. Square Points (A) - Row 1 is x, Row 2 is y
  pointsA = [
    {x: 100, y: 100}, // (1, 1) scaled for screen
    {x: -100, y: 100}, // (-1, 1)
    {x: -100, y: -100}, // (-1, -1)
    {x: 100, y: -100}  // (1, -1)
  ];

  // 2. Wedge Points (B)
  pointsB = [
    {x: 500, y: -200}, // (5, -2) scaled
    {x: 400, y: 300},  // (4, 3)
    {x: 400, y: 0},    // (4, 0)
    {x: 300, y: -200}  // (3, -2)
  ];
}

function draw() {
  background(240); // Double buffering (clear screen every frame)
  translate(width / 4, height / 2); // Screen center adjust karne ke liye
  
  // Drawing logic
  strokeWeight(2);
  
  // Draw Source Shape (Blue)
  stroke(0, 0, 255, 50); 
  drawShape(pointsA);
  
  // Draw Target Shape (Red)
  stroke(255, 0, 0, 50);
  drawShape(pointsB);

  // 3. LERP Logic (The Core Task)
  stroke(0, 150, 0); // Green for Interpolated shape
  strokeWeight(3);
  beginShape();
  for (let i = 0; i < pointsA.length; i++) {
    // Math formula: P(t) = (1-t)A + tB
    let interX = lerp(pointsA[i].x, pointsB[i].x, t);
    let interY = lerp(pointsA[i].y, pointsB[i].y, t);
    vertex(interX, interY);
    
    // Optional: Draw mapping lines (The proof)
    line(pointsA[i].x, pointsA[i].y, pointsB[i].x, pointsB[i].y);
  }
  endShape(CLOSE);

  // t ki value update karna (0 se 1 tak loop)
  t += speed;
  if (t > 1 || t < 0) speed *= -1; 
  
  // Text labels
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