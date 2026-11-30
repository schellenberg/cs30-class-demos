// Ball OOP Demo

class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dx = random(-5, 5);
    this.dy = random(-5, 5);
    this.radius = random(15, 40);
    this.r = random(255);
    this.g = random(255);
    this.b = random(255);
  }

  display() {
    noStroke();
    fill(this.r, this.g, this.b);
    circle(this.x, this.y, this.radius*2);
  }

  move() {
    this.x += this.dx;
    this.y += this.dy;

    //phase across if fall off the screen
    if (this.x > width + this.radius) {
      this.x = -this.radius;
    }
    if (this.x < -this.radius) {
      this.x = width + this.radius;
    }

    if (this.y > height + this.radius) {
      this.y = -this.radius;
    }
    if (this.y < -this.radius) {
      this.y = height + this.radius;
    }
  }

  bounceOff(otherBall) {
    let radiiSum = this.radius + otherBall.radius;
    let distanceApart = dist(this.x, this.y, otherBall.x, otherBall.y);
    if (radiiSum >= distanceApart) {
      //we just collided
      let tempX = this.dx;
      let tempY = this.dy;

      this.dx = otherBall.dx;
      this.dy = otherBall.dy;

      otherBall.dx = tempX;
      otherBall.dy = tempY;

      //just a BS check
      // this.r = 255;
      // this.b = 0;
      // this.g = 0;
      // otherBall.r = 255;
      // otherBall.b = 0;
      // otherBall.g = 0;
    }
  }
}

let ballArray = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  for (let theBall of ballArray) {
    theBall.move();
    for (let otherBall of ballArray) {
      if (theBall !== otherBall) {
        theBall.bounceOff(otherBall);
      }
    }
    theBall.display();
  }
}

function mousePressed() {
  let someBall = new Ball(mouseX, mouseY);
  ballArray.push(someBall);
}