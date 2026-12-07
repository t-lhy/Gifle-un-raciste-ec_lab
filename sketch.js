let images = [];
let musique;
let index = 2;         
let lance = false;      
const DEBUT_MUSIQUE = 72;
const IMAGES_PAR_SECONDE = 8;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(min(displayDensity(), 2)); 
  imageMode(CENTER);
  frameRate(IMAGES_PAR_SECONDE);

  await document.fonts.load('900 40px "DM Sans"');
  await document.fonts.load('300 40px "DM Sans"'); 

  for (let i = 1; i <= 4; i++) {
    images.push(await loadImage(`assets/${i}.png`));
  }

  musique = new Audio('assets/Gesaffelstein%20-%20HATE%20OR%20GLORY%20(Official%20Video).mp3');
  musique.addEventListener('ended', () => {
    musique.currentTime = DEBUT_MUSIQUE;
    musique.play();
  });
}

function draw() {
  background(0);
  if (images.length < 4) return; 

  let img;
  if (!lance) {
    img = images[0]; 
  } else {
    index = (index + 1) % 3;
    img = images[1 + index];
  }

  let echelle = height > width ? 0.9 : 0.5;
  let s = min(width / img.width, height / img.height) * echelle;
  let w = img.width * s;
  let h = img.height * s;

  let taille = w / 9;
  let ecart = taille * 0.6;
  let tailleLegende = max(w / 40, 11);
  let ecartLegende = tailleLegende * 0.8;
  let haut = (height - (taille + ecart + h + ecartLegende + tailleLegende)) / 2;

  fill(255);
  noStroke();
  textAlign(CENTER, TOP);
  textFont('DM Sans');
  textWeight(900);
  textSize(taille);
  text('GIFLE UN RACISTE', width / 2, haut);

  let hautImage = haut + taille + ecart;
  image(img, width / 2, hautImage + h / 2, w, h);

  fill(180);
  textAlign(LEFT, TOP);
  textWeight(300);
  textSize(tailleLegende);
  text('© Denis Allard', width / 2 - w / 2, hautImage + h + ecartLegende);
}

function mousePressed() {
  if (!musique) return;

  if (!lance) {
    lance = true;
    musique.currentTime = DEBUT_MUSIQUE;
    musique.play();
  } else {
    lance = false;
    index = 2; 
    musique.pause();   
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
