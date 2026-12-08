let y = 0;
let x = 0;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  background(30, 20, 81)

  frameRate(8);

}

function draw() {
  noStroke();
  let aleatoire = random(1);

  if (aleatoire < 0.2) {
    fill(244, 146, 0 ,120)
  }

  if (aleatoire >= 0.2 && aleatoire < 0.5) {
    fill(199, 6, 57, 120)
  }

  if (aleatoire >= 0.5 && aleatoire < 0.8) {
   fill(145, 12, 63, 120)
  }

  if (aleatoire >= 0.8) {
    fill(255, 87, 51, 120)
  }


  rect(x + random(-5, 5), y, 190, 24);
  
  y = y + 30 + random(-5, 5);
  if (y > height) {
    x = x + 250;
    y = 0;
  }

  if (x > width) {
    x = 0;
    y = 0;
  }
  print(x);

}

