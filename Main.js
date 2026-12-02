import Character from './character.js';
import Platform from './platform.js';

let character;
let platform;

function setup() {
    createCanvas(500, 500);
    character = new Character(225, 225, 50, 50);
    platform = new Platform(225, 350, 90, 20);
}

function draw() {
    background("blue");

    character.fall();
    character.update();

    const hitTopOfPlatform =
        character.y + character.height >= platform.yPos &&
        character.y + character.height <= platform.yPos + platform.height &&
        character.x + character.width > platform.xPos &&
        character.x < platform.xPos + platform.width &&
        character.vy >= 0;

    if (hitTopOfPlatform) {
        character.y = platform.yPos - character.height;
        character.bounce();
    }

    platform.draw();
    character.draw();
}


