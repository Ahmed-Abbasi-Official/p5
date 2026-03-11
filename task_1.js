// Assignment 2: Interactive Shape Morphing (LERP)
let shapeA = [];      // Pehli shape ke points
let shapeB = [];      // Doosri shape ke points
let drawingA = true;  // Mode track karne ke liye
let animating = false; 
let t = 0;            // Interpolation factor
let speed = 0.01;     // Animation speed

function setup() {
  createCanvas(windowWidth, windowHeight - 100);
  textFont('Arial');
}

function draw() {
  background(245); // Double Buffering: Clear screen every frame

  // --- UI Instructions ---
  fill(0);
  noStroke();
  textSize(16);
  text("1. LEFT CLICK: Draw Shape A", 20, 30);
  text("2. Press SPACEBAR: Switch to Shape B", 20, 50);
  text("3. Press 'S': Start/Stop Animation | Press 'R': Reset All", 20, 70);
  
  // Current Status Display
  textSize(20);
  textStyle(BOLD);
  if (drawingA) {
    fill(0, 0, 255);
    text("MODE: Drawing SHAPE A (Points: " + shapeA.length + ")", 20, 110);
  } else if (!animating) {
    fill(255, 0, 0);
    text("MODE: Drawing SHAPE B (Points: " + shapeB.length + " / " + shapeA.length + ")", 20, 110);
  } else {
    fill(0, 150, 0);
    text("MODE: ANIMATING (t = " + nf(t, 1, 2) + ")", 20, 110);
  }
  textStyle(NORMAL);

  // --- Drawing Logic ---
  noFill();
  strokeWeight(2);

  // 1. Draw Shape A (Blue)
  stroke(0, 0, 255, 80);
  drawShape(shapeA);

  // 2. Draw Shape B (Red)
  stroke(255, 0, 0, 80);
  drawShape(shapeB);

  // 3. LERP / Tweening Animation (Green)
  if (animating && shapeA.length === shapeB.length) {
    stroke(0, 150, 0);
    strokeWeight(4);
    beginShape();
    for (let i = 0; i < shapeA.length; i++) {
      // Linear Interpolation Formula: (1-t)A + tB
      let interX = lerp(shapeA[i].x, shapeB[i].x, t);
      let interY = lerp(shapeA[i].y, shapeB[i].y, t);
      vertex(interX, interY);
      
      // Optional: Draw path lines
      push();
      stroke(200, 100);
      strokeWeight(1);
      line(shapeA[i].x, shapeA[i].y, shapeB[i].x, shapeB[i].y);
      pop();
    }
    endShape();

    // Task (c): Increment t then reverse for repeated mutation
    t += speed;
    if (t > 1 || t < 0) speed *= -1; 
  }
}

// Left click handle karne ke liye
function mousePressed() {
  if (mouseButton === LEFT && !animating) {
    if (drawingA) {
      shapeA.push({x: mouseX, y: mouseY});
    } else if (shapeB.length < shapeA.length) {
      shapeB.push({x: mouseX, y: mouseY});
    }
  }
}

// Keyboard interactions handle karne ke liye
function keyPressed() {
  // SPACEBAR: Mode Switch (A to B)
  if (key === ' ') {
    if (drawingA && shapeA.length > 2) {
      drawingA = false;
      console.log("Switched to Shape B");
    } else {
      alert("Pehle Shape A draw karein (kam se kam 3 points)!");
    }
  }

  // 'S': Start/Stop Animation
  if (key === 's' || key === 'S') {
    if (shapeA.length > 0 && shapeA.length === shapeB.length) {
      animating = !animating;
    } else {
      alert("Error: Shape B mein bhi exactly " + shapeA.length + " points lagayein!");
    }
  }

  // 'R': Reset everything
  if (key === 'r' || key === 'R') {
    shapeA = [];
    shapeB = [];
    drawingA = true;
    animating = false;
    t = 0;
    speed = Math.abs(speed);
  }
}

function drawShape(points) {
  beginShape();
  for (let p of points) {
    vertex(p.x, p.y);
  }
  endShape();
}