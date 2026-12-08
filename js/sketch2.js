let img;
let img2;
let img3; 
let img4;

async function setup() {
    createCanvas(windowWidth,windowHeight);
    background(168, 148, 255)
    //background(122,168,240);

  img = await loadImage("image perso/concombre.PNG"); 
  img2 = await loadImage("image perso/tomate.PNG");
  img3 = await loadImage("image perso/oeuf.PNG");
  img4 = await loadImage("image perso/oignon.PNG")
  imageMode(CENTER);
  img.resize(520, 0);
  img2.resize(400, 0);
  img3.resize(550, 0);
  img4.resize(300, 0);
}
function draw(){
  let screen = get();
  screen.resize(width -700, 0);
  image(screen, width/2, height/2);
}


let x = 0;
function mousePressed() {
  let aleatoire = random(4);
  if (aleatoire<1) {
    concombre();
  }

  if (aleatoire>1 && aleatoire<2){
    tomate();
  }

  if (aleatoire>2 && aleatoire<3) {
    oeuf();
  }

  if (aleatoire>3){
    oignon();
  }
 
}

function concombre(){
  push();
  blendMode(SUBTRACT)
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img, 0, 0);
  pop();
}

function tomate(){
  push();
  blendMode(HARD_LIGHT)
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img2, 0, 0);
  pop();
}

function oeuf(){
  push();
  blendMode(SUBTRACT)
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img3, 0, 0);
  pop();
}

function oignon(){
  push();
  blendMode(OVERLAY)
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img4, 0, 0);
  pop();
}