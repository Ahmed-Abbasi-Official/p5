let shapeA = [];      
let shapeB = [];      
let drawingA = true;  
let animating = false; 
let t = 0;            
let speed = 0.01;     

function setup() {
  createCanvas(windowWidth, windowHeight - 100);
  textFont('Arial');
}

function draw() {
  background(245); 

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

  noFill();
  strokeWeight(2);

  stroke(0, 0, 255, 80);
  drawShape(shapeA);

  stroke(255, 0, 0, 80);
  drawShape(shapeB);

  if (animating && shapeA.length === shapeB.length) {
    stroke(0, 150, 0);
    strokeWeight(4);
    beginShape();
    for (let i = 0; i < shapeA.length; i++) {
      let interX = lerp(shapeA[i].x, shapeB[i].x, t);
      let interY = lerp(shapeA[i].y, shapeB[i].y, t);
      vertex(interX, interY);
      
      push();
      stroke(200, 100);
      strokeWeight(1);
      line(shapeA[i].x, shapeA[i].y, shapeB[i].x, shapeB[i].y);
      pop();
    }
    endShape();

    t += speed;
    if (t > 1 || t < 0) speed *= -1; 
  }
}

function mousePressed() {
  if (mouseButton === LEFT && !animating) {
    if (drawingA) {
      shapeA.push({x: mouseX, y: mouseY});
    } else if (shapeB.length < shapeA.length) {
      shapeB.push({x: mouseX, y: mouseY});
    }
  }
}

function keyPressed() {
  if (key === ' ') {
    if (drawingA && shapeA.length > 2) {
      drawingA = false;
      console.log("Switched to Shape B");
    } else {
      alert("Pehle Shape A draw karein (kam se kam 3 points)!");
    }
  }

  if (key === 's' || key === 'S') {
    if (shapeA.length > 0 && shapeA.length === shapeB.length) {
      animating = !animating;
    } else {
      alert("Error: Shape B mein bhi exactly " + shapeA.length + " points lagayein!");
    }
  }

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