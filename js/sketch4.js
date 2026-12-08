let img;
let img2;
let img3; 

async function setup() {
    createCanvas(windowWidth,windowHeight);

  img = await loadImage("image perso/Crâne argenté.png"); 
  img2 = await loadImage("image perso/Rose noire.png");
  img3 = await loadImage("image perso/Rose rouge.png");
  imageMode(CENTER);
  img.resize(520, 0);
  img2.resize(400, 0);
  img3.resize(550, 0);
   background(255, 255, 255);
}

function draw(){
    push();
    let c = get()
    translate(width/2, height/2);

    scale(1, -1);
    tint(255, 50);

  image(c, 0, 0);
  pop();
}


function mousePressed() {
  let aleatoire = random(3);
  if (aleatoire<1) {
    argente();
  }

  if (aleatoire>1 && aleatoire<2){
    noire();
  }

  if (aleatoire>2) {
    rouge();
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

function rouge(){
  push();
  translate(mouseX, mouseY);
  rotate(random(360));
	image(img3, 0, 0);
  pop();
}