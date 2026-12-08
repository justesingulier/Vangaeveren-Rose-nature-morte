let img;
let img2;
let img3; 
let img4;

async function setup() {
    createCanvas(windowWidth,windowHeight);

  img = await loadImage("image perso/concombre.PNG"); 
  img2 = await loadImage("image perso/tomate.PNG");
  img3 = await loadImage("image perso/oeuf.PNG");
  img4 = await loadImage("image perso/oignon.PNG")
  imageMode(CENTER);
  img.resize(520, 0);
  img2.resize(400, 0);
  img3.resize(550, 0);
  img4.resize(300, 0);
   background(168, 148, 255);
}

function draw(){
 // background(168, 148, 255);
  let screen1 = get();
  screen1.resize(width - 600, 0);
  blendMode(BLEND)
   // background(168, 148, 255);
  image(screen1, width/2, height/2);


    let screen = get();
  screen.resize(width - random(200), 0);
  //blendMode(DARKEST)

  image(screen, width/2, height/2, width, height);
  noSmooth();
}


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

// function draw() {
//   background(255);
//   push();
//   imageMode(CENTER);
//   //image(video, 0, 0, width, height, 0, 0, video.width, video.height, COVER);
//   pop();
// }

function concombre(){
  push();
  blendMode(BLEND)
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img, 0, 0);
  pop();
}

function tomate(){
  push();
 blendMode(DARKEST)
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img2, 0, 0);
  pop();
}

function oeuf(){
  push();
 // blendMode(SUBTRACT)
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