let img;
let img2; 

async function setup() {
    createCanvas(windowWidth,windowHeight);

  img = await loadImage("image perso/Crâne pnj.png"); 
  img2 = await loadImage("image perso/Rose noire.png");
  imageMode(CENTER);
  img.resize(520, 0);
  img2.resize(400, 0);
   background(255, 255, 255);
}

let nbrPixel = 800;
function draw(){
    stroke(255, 255, 255, random(100));
    for (let i=0; i<= nbrPixel; i++){
        strokeWeight(random(17));
        point(random(width), random(height));
        }

}


function mousePressed() {
  let aleatoire = random(4);
  if (aleatoire<1) {
    argente();
  }

  if (aleatoire>1 && aleatoire<2){
    noire();
  }

  if (aleatoire>2 && aleatoire<3) {
    negatif();
  }

  if (aleatoire>3) {
    blanche();
  }
}


function argente(){
  push();
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img, 0, 0);
  pop();
}

function noire(){
  push();
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img2, 0, 0);
  pop();
}

function negatif(){
  push();
  blendMode(DIFFERENCE);
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img, 0, 0);
  pop();
}

function blanche(){
  push();
  blendMode(DIFFERENCE);
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img2, 0, 0);
  pop();
}