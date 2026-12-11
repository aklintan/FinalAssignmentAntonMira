import Character from './character.js';
import Platform from './Platform.js';
import Button from './startButton.js';

let character;
let backgroundImage;
let characterImage;
let cloudImage;
let breakingCloudImage;

let platforms = [];
let gameState = "start"; // "start" | "playing" | "gameover"

const platformSpeed = 4.5;
const platformGap = 160;
const platformWidth = 110;
const platformHeight = 55;

const startButton = new Button(175, 230, 150, 50, "Start Game");

function preload() {
    backgroundImage = loadImage("./images/background.jpg");
    characterImage = loadImage("./images/character.png");
    cloudImage = loadImage("./images/cloud.png");
    breakingCloudImage = loadImage("./images/askmoln.png");
}

function setup() {
    createCanvas(500, 500);
    frameRate(30);
    resetGame();
}

function resetGame() {
    platforms = [];

    character = new Character(225, 125, 95, 95, characterImage);

    const platformCount = ceil(height / platformGap) + 1;
    const startPlatformY = character.y + character.height;

    for (let i = 0; i < platformCount; i++) {
        const xPos = i === 0 ?
            character.x + character.width / 2 - platformWidth / 2 :
            random(0, width - platformWidth);

        // Choose platform type
        let type = "normal";

        if (i !== 0) {
            let chance = random();

            if (chance < 0.15) {
                type = "breaking";
            } else if (chance < 0.35) {
                type = "moving";
            }
        }

        let platformImage = cloudImage;
        if (type === "breaking") {
            platformImage = breakingCloudImage;
        }

        platforms.push(
            new Platform(
                xPos,
                startPlatformY - i * platformGap,
                platformWidth,
                platformHeight,
                platformImage,
                type
            )
        );
    }
}

function draw() {
    image(backgroundImage, 0, 0, width, height);

    if (gameState === "start") {
        drawStartScreen();
    } else if (gameState === "playing") {
        updateAndDrawGameplay();
    } else if (gameState === "gameover") {
        drawGameOverScreen();
    }
}

function drawStartScreen() {
    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(32);
    text("Platform Bounce", width / 2, 160);
    pop();

    startButton.draw(mouseX, mouseY);
}

function drawGameOverScreen() {
    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(32);
    text("Game Over", width / 2, 160);
    text("Click Start Game to play again", width / 2, 210);
    pop();

    startButton.draw(mouseX, mouseY);
}


function updateAndDrawGameplay() {
    character.fall();
    character.update();

    for (let i = 0; i < platforms.length; i++) {
        let p = platforms[i];

        p.moveDown(platformSpeed);

        p.moveSideways();

        if (p.yPos > height) {
            let highestY = platforms[0].yPos;
            for (let j = 1; j < platforms.length; j++) {
                if (platforms[j].yPos < highestY) {
                    highestY = platforms[j].yPos;
                }
            }

            p.resetAbove(highestY - platformGap, 0, width - p.width);
        }

        let hitTopOfPlatform =
            !p.broken &&
            character.y + character.height >= p.yPos &&
            character.y + character.height <= p.yPos + p.height &&
            character.x + character.width > p.xPos &&
            character.x < p.xPos + p.width &&
            character.vy >= 0;

        if (hitTopOfPlatform) {
            character.y = p.yPos - character.height;
            character.bounce();

            p.breakPlatform();
        }

        p.draw();
    }

    character.draw();

    if (character.dead || character.y > height) {
        gameState = "gameover";
    }
}

function mousePressed() {
    if (
        (gameState === "start" || gameState === "gameover") &&
        startButton.isInside(mouseX, mouseY)
    ) {
        resetGame();
        gameState = "playing";
    }
}

