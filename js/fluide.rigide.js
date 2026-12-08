let img2;
let img3; 
let img4;

async function setup() {
    createCanvas(windowWidth,windowHeight);
    background(183, 186, 127)
    //background(158, 171, 103)

  img2 = await loadImage("image perso/Pêche.png");
  img3 = await loadImage("image perso/Poire.png");
  img4 = await loadImage("image perso/Raisin.png")
  imageMode(CENTER);
  img2.resize(400, 0);
  img3.resize(450, 0);
  img4.resize(500, 0);
}
function draw(){
  let screen = get();
  screen.resize(width -700, 0);
  image(screen, width/2, height/2);
}


let x = 0;
function mousePressed() {
  let aleatoire = random(3);
  if (aleatoire<1) {
    pêche();
  }

  if (aleatoire>1 && aleatoire<2){
    poire();
  }

  if (aleatoire>2) {
    raisin();
  }
 
}

function pêche(){
  push();
  blendMode(HARD_LIGHT)
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img2, 0, 0);
  pop();
}

function poire(){
  push();
  blendMode(SUBTRACT)
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img3, 0, 0);
  pop();
}

function raisin(){
  push();
  blendMode(HARD_LIGHT)
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img4, 0, 0);
  pop();
}