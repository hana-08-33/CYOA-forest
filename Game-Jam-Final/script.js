/* VARIABLES */
let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let muteButton;
let nextButton;
let hopeButton;
let proceedButton;
let muteText = "mute";
let unmuteText = "click enter on your keyboard to unmute"
let screen = 0;
let bgMusic; 
let bgForest;
let bling; 
let catcher, fallingObject;
let score = 0;
/* PRELOAD LOADS FILES */
function preload(){
   bgMusic = loadSound('forest.mp3'); 
   bgForest = loadImage('bgForest.jfif');
   bling = loadImage('bling .png');
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600, 400);
  textAlign(CENTER);
  textSize(20);
  stroke("black");
  strokeWeight(2);
  // Set up the home screen
  background(bgForest);
  fill("white");
  text("Welcome to your own adventure, \n where every choice shapes your story.\n Even when paths lead to unexpected endings, hope remains.\n Each setback is just a chance to turn the page \n and find a better ending waiting for you.",
    width / 2,
    height / 2 - 100)
  // Create buttons for all screens
  enterButton = new Sprite(width / 2, height / 2 + 100);
  muteButton = new Sprite(width/2 - 240, height /2 - 160,"s");
  a1Button = new Sprite(-200, -200);
  a1Button.rotationLock = true;
  a2Button = new Sprite(-200, -200);
  a2Button.rotationLock = true;
  b1Button = new Sprite(-100, -100, "s");
  b1Button.rotationLock = true;
  b2Button = new Sprite(-150, -150,"s");
  b2Button.rotationLock = true;
  hopeButton = new Sprite(-200, -200,"s");
  hopeButton.rotationLock = true;
  nextButton = new Sprite(-200, -200,"s");
  nextButton.rotationLock = true;
  proceedButton = new Sprite(-100, -100);
  proceedButton.rotationLock = true;

  //create quest sprites 
  catcher = new Sprite(-200,-300,100,20, "k");
  catcher.rotationLock = true;
  catcher.color = color("#7a722a");
  fallingObject = new Sprite(-100,0);
  fallingObject.color = color("#7a722a");
  fallingObject.vel.y = 2;

  // Add the image to the sprite
  fallingObject.addImage('default', bling);

  //bling size 
 fallingObject.scale = 0.07;
  // Play background music (looped)
  if (!bgMusic.isPlaying()) {
    bgMusic.loop(); 
  }
}

/* DRAW LOOP REPEATS */
function draw() {
  //background
  // Display enter button
  enterButton.w = 100;
  enterButton.color = "#7a722a";
  enterButton.text = "ENTER";
  //display mute button
  muteButton.w = "70";
  muteButton.h = "20";
  muteButton.color = "#7a722a";
  muteButton.text = muteText;
  //check mute button
  if (muteButton.mouse.presses() ) {
    bgMusic.pause();
    muteText = "unmute";
    textSize(15);
    fill("white");
    text (unmuteText, width/2 - 150,20);
  } 
  else if (kb.presses("enter")) {
  bgMusic.play();
  muteText = "mute";
  }
  // Check enter button
  if (enterButton.mouse.presses()) {
    fill("white");
    showScreen1();
    screen = 1;
  }
  if (screen == 1) {
    if (a1Button.mouse.presses()) {
      print("display screen 2");
      fill("white");
     showScreen2();
      screen = 2;
    }
    else if (a2Button.mouse.presses()) {
      print("display screen 5");
      fill("white");
     showScreen5();
      screen = 5;
    }
  }
  if  (hopeButton.mouse.presses()){
    fill("white");
    showScreenHope();
    screen = 6;
  }
   if (screen == 2){
    if (b1Button.mouse.presses()) {
       fill("white");
      showScreen3();

      screen = 3;
    } else if (b2Button.mouse.presses()){
      fill("white");
      showScreen4();

      screen = 4;
    }
  }
  if (screen == 3){
    if(hopeButton.mouse.presses()){
      showScreenHope();
       screen = 6;
    }
  } 
  else if (screen == 4){
    if(hopeButton.mouse.presses()){
      showScreenHope();
       screen = 6;
    }
  }
  if (screen == 6){
    if(nextButton.mouse.presses()){
      print("screen == 6");
      showQuest();
      screen = 7;
    }
  }
  //I EDITED THIS!!! CHANGED
   if (screen == 7){
     print("screen == 7");
    background(bgForest);
     //print score and instruction
     fill("black");
     textSize(19);
     text("Move the \ncatcher with the \nleft and right \narrow keys to \ncatch the trinkets\nof hope.", width-100, 20);
     textSize (20);
     text("Score",width-100,170);
     text(score, width-100,190);
    //If movingObject reaches bottom, move back to random position at top
    if (fallingObject.y >= 400) {
      fallingObject.y = 0;
      fallingObject.x = random(200,450);
      fallingObject.vel.y = random(1,5);
    }
     //move catcher 
     //background(bgForest);
    if (kb.pressing("left"))
    {
      catcher.vel.x = -3;
    }  else if (kb. pressing("right")) {
      catcher.vel.x = 3;
    } else {catcher.vel.x = 0}

     if (catcher.x < 50){
      catcher.x = 50;
    } else if (catcher.x > 450){
      catcher.x= 450;
    }
  }
   //if fallignObject collides with catcher, move fallingObject to top
   if (fallingObject.collides(catcher)){
     fallingObject.y = 0;
     fallingObject.x = random(200,450);
     fallingObject.vel.y = random(2,5);
     fallingObject.direction = "down";
     score = score + 1;
 }
  if (fallingObject.collides(muteButton)){
     fallingObject.y = 0;
     fallingObject.x = random(200,450);
     fallingObject.vel.y = random(2,5);
     fallingObject.direction = "down";
  }
  if (score == 10) {
    showScreenWin();
    score =0;
    screen = 8;
  }
  if (screen == 8){
    if (proceedButton.mouse.presses()){
      showScreen9();
      screen = 9;
    }
  }
}

/* FUNCTIONS */
function showScreen1() {
  textSize(15);
  background(bgForest);
  text("As the mist parted, you stepped into the enchanted forest,\n where ancient trees whispered secrets in the breeze.\n A golden path glowed faintly beneath your feet, \ninviting you deeper into the heart of the unknown.\n Every leaf shimmered with magic,\n and the air buzzed with unseen energy. With each step,\n you felt the promise of adventure ahead,\n knowing the forest held both danger and wonder.\n Your journey had just begun.\n Make your first choice.", width / 2,
    height / 2 - 100);
  enterButton.visible = false;
  // Add A1 button
  a1Button.pos = { x: width / 2 - 105, y: height - 100 };
  a1Button.w = 100;
  a1Button.color = "#7a722a";
  a1Button.text = "Follow\npath";
  // Add A2 button
  a2Button.pos = { x: width / 2 + 105, y: height - 100 };
  a2Button.color = "#7a722a";
  a2Button.w = 100;
  a2Button.text = "Stay\nstill";
}
function showScreen2() {
   textSize(15);
  background(bgForest);
  text("You walked the golden path, the forest revealing \nstrange shadows and distant whispers. With each step, \nthe air grew heavier, pulling you toward the unknown. \nSoon, the path split into two—both dark and shrouded in mist, \nwith no light to guide you. One route twisted into dense fog,\n the other disappearing into a tunnel of gnarled trees. \nThe choice between these eerie paths would determine your fate.\n Make your second choice", width / 2, height / 2 - 100);
  b1Button.pos = { x: width / 2 - 105, y: height - 100 };
  b1Button.w = 100;
  b1Button.color = "#7a722a";
  b1Button.text = "Foggy\nroute";
  b2Button.pos = { x: width / 2 + 105, y: height - 100 };
  b2Button.color = "#7a722a";
  b2Button.w = 100;
  b2Button.text = "Trees\ntunnel";
  a1Button.pos = { x: -100, y: -100 };
  a2Button.pos = { x: -100, y: -100 };
}
function showScreen3(){
   textSize(15);
   background(bgForest);
   text("You stepped into the dense fog, \nwhere the world blurred and shadows danced just out of sight. \nThe path twisted and turned, leading you deeper into the unknown, \nthe air growing colder with each step. As you pushed forward, \nthe fog thickened, swallowing the last remnants of light. \nThe forest’s magic began to fade, the vibrant life around you wilting away. \nBy the time you found your way out, the enchanted forest had withered, \nits magic lost to the creeping mist. YOU LOST!",width/2,height/2-100);
  a1Button.pos = { x: -100, y: -100 };
  a2Button.pos = { x: -100, y: -100 };
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -100, y: -100 };
  hopeButton.pos = {x:width / 2, y:height / 2 + 100};
  hopeButton.color = "#7a722a";
  hopeButton.w = 100;
  hopeButton.text = "Click me";
}
function showScreen4(){
   textSize(15);
  background(bgForest);
  text("You entered the tunnel of gnarled trees, their twisted branches closing in around you. \nThe air grew colder, and the whispers of the forest turned to silence. \nAs you pressed on, the light behind you faded, leaving only shadows ahead. \nThe further you went, the more the magic of the forest seemed to drain away, \nleaving it dull and lifeless. When you finally emerged, \nthe enchanted forest was no more, \nits wonders lost to the darkness you chose. YOU LOST! ",width/2,height/2-100);
  a1Button.pos = { x: -100, y: -100 };
    a2Button.pos = { x: -100, y: -100 };
    b1Button.pos = { x: -100, y: -100 };
    b2Button.pos = { x: -100, y: -100 };
  hopeButton.pos = {x:width / 2, y:height / 2 + 100};
  hopeButton.color = "#7a722a";
  hopeButton.w = 100;
  hopeButton.text = "Click me";
  }


function showScreen5() {
   textSize(15);
  background(bgForest);
  text("You stood at the entrance of the enchanted forest,\nthe golden path just inches away. \nThe whispers of ancient trees beckoned, but fear rooted you to the spot. \nDays turned to nights as the forest watched, waiting for a step that never came. \nEventually, the magic faded, leaving you \nin the shadow of what could have been. \nYou turned back, the adventure forever lost. \nYOU LOST!" ,width/2,height/2-100);
  enterButton.visible = false;
  a1Button.pos = { x: -100, y: -100 };
  a2Button.pos = { x: -100, y: -100 };
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -100, y: -100 };
  hopeButton.pos = {x:width / 2, y:height / 2 + 100};
  hopeButton.color = "#7a722a";
  hopeButton.w = 100;
  hopeButton.text = "Click me";
}
function showScreenHope(){
  textSize(19);
  background(bgForest);
  text("Even in the darkest times, there's always a light that finds its way.\n Every new day brings a chance for a better ending to your story.\nWhen things seem lost, remember to stay strong. \nYour journey isn't over, and hope will guide you along.\n Now you'll be sent on a side quest\n to collect (10) trinkets of hope to unlock a better ending \n to your story." ,width/2,height/2-100);
   enterButton.visible = false;
  hopeButton.visible = false;
  nextButton.pos = {x:width / 2, y:height / 2 + 100};
  nextButton.color = "#7a722a";
  nextButton.w = 100;
  nextButton.text = "next";
}
function showQuest(){
  a1Button.pos = { x: -100, y: -100 };
  a2Button.pos = { x: -100, y: -100 };
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -100, y: -100 };
  enterButton.pos = { x: -100, y: -100 };
  hopeButton.pos = { x: -100, y: -100 };
  nextButton.pos = { x: -100, y: -100 };
  
  catcher.pos = {x: 200, y: 300};
  fallingObject.pos = {x: 100, y:0};
  // Draw directions to screen
  fill("white");
  textSize(19);
  text("Move the \ncatcher with the \nleft and right \narrow keys to \ncatch the trinkets \nof hope.", width-100, 20);
  textSize (20);
  text("Score",width-100,170);
  text(score, width-100,190);
}
function showScreenWin (){
   background(bgForest);
  //draw the buttons off the screen 
  a1Button.pos = { x: -100, y: -100 };
  a2Button.pos = { x: -100, y: -100 };
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -100, y: -100 };
  enterButton.pos = { x: -100, y: -100 };
  hopeButton.pos = { x: -100, y: -100 };
  nextButton.pos = { x: -100, y: -100 };
  catcher.pos = {x: -200, y: -300};
  fallingObject.pos = {x: -100, y:-100};
 //"you have collected hope rays text"
  fill("white");
  text("BETTER ENDING UNLOCKED! \n Click next to explore your new ending.",width/2,height/2-100);
  //next button
  proceedButton.pos = {x:width / 2, y:height / 2 + 100};
  proceedButton.color = "#7a722a";
  proceedButton.w = 100;
  proceedButton.text = "next";
}
function showScreen9(){
  background(bgForest);
   fill("white");
  a1Button.pos = { x: -100, y: -100 };
  a2Button.pos = { x: -100, y: -100 };
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -100, y: -100 };
  enterButton.pos = { x: -100, y: -100 };
  hopeButton.pos = { x: -100, y: -100 };
  nextButton.pos = { x: -100, y: -100 };
  catcher.pos = {x: -200, y: -300};
  fallingObject.pos = {x: -100, y:-100};
  proceedButton.pos = {x:-100, y:-100};
  textSize(15);
 text("Just as you lost hope, a soft light broke through the mist, \nand the forest stirred with life. \nThe trees straightened, their whispers growing warm and inviting. \nMagic flowed back into the land, illuminating a hidden path \nleading to a shimmering waterfall. \nThe forest, revived and vibrant, welcomed you with open arms. \nYour adventure continued, \nnow filled with the promise of wonder and joy. YOU WON!\n\n\n THE END <3",width/2,height/2-100);
}


