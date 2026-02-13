let sanrioImgs = [];
let bouquetGif;
let activeCharacters = [];
let batchSize = 3; 
let song;

function preload() {
  // Load Sanrio images
  for (let i = 1; i <= 7; i++) {
    sanrioImgs.push(loadImage(`sanrio${i}.png`));
  }

  // Load the music (make sure the file is in the same folder)
  song = loadSound('JVKE - her.mp3');
}

function setup() {
  createCanvas(600, 700);

  bouquetGif = createImg('bouquet.gif', 'bouquet');
  bouquetGif.size(200, 300);
  bouquetGif.position(width/2 - 100, height/2 - 180);

  createNewBatch();

  // Play music button (required by browsers)
  let playButton = createButton("Play Music");
  playButton.position(20, 650);
  playButton.mousePressed(() => {
    userStartAudio().then(() => {
      song.loop();        // loops the song
      song.setVolume(0.5); // soft background music
    });
    playButton.hide(); // remove button after clicked
  });
}

function draw() {
  background(255); 

  // Draw Sanrios
  let allGone = true;
  for (let char of activeCharacters) {
    char.update();
    char.display();
    if (!char.isDead) allGone = false;
  }
  if (allGone) createNewBatch();

  // Static text block beside the bouquet, small text
  fill(120, 50, 150);
  textSize(8);
  textFont('Georgia');
  textAlign(LEFT);

  let message = "Happy Valentine’s Day, my Liege. I just want you to know how much I appreciate you. For all the laughter, the support, and the way you always make life better just by being in it. I’m grateful for our friendship, and I hope today reminds you how important you are to me. You’ve been there for me through every high and low, and I can’t imagine going through life without you by my side. Your kindness, your strength, and the way you make everyone feel seen and loved is something truly rare. Thank you for being the person you are, for being my safe place, my confidant, and my constant reminder that genuine friendship exists. I hope you know, more than words can ever say, how deeply you are valued and loved.";

  // Display the message
  text(message, 40, 200, 180, 380);
}

function createNewBatch() {
  activeCharacters = [];
  let shuffled = shuffle(sanrioImgs); 
  for (let i = 0; i < batchSize; i++) {
    activeCharacters.push(new PopUpSanrio(shuffled[i]));
  }
}

class PopUpSanrio {
  constructor(img) {
    this.img = img;
    this.x = random(100, width - 100);
    this.y = random(100, height - 300); 
    this.size = 0;
    this.maxSize = 50; 
    this.timer = 0;
    this.lifeSpan = random(60, 100); 
    this.isDead = false;
    this.state = "popping";
  }

  update() {
    if (this.state === "popping") {
      this.size += 4;
      if (this.size >= this.maxSize) this.state = "visible";
    } else if (this.state === "visible") {
      this.timer++;
      if (this.timer > this.lifeSpan) this.state = "vanishing";
    } else if (this.state === "vanishing") {
      this.size -= 4;
      if (this.size <= 0) this.isDead = true;
    }
  }

  display() {
    imageMode(CENTER);
    if (this.size > 0) image(this.img, this.x, this.y, this.size, this.size);
  }
}