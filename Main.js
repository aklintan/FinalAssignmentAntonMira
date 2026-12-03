import Character from './character.js';
import Platform from './platform.js';

let character;
let platforms = [];

function setup() {
    createCanvas(500, 500);
    character = new Character(225, 225, 50, 50);

    platforms.push(new Platform(205, 350, 90, 20));

    platforms.push(new Platform(random(0,410), 270, 90, 20));
    platforms.push(new Platform(random(0,410), 190, 90, 20));
    platforms.push(new Platform(random(0,410), 110, 90, 20));
}

function draw() {
    background("blue");

    character.fall();
    character.update();

    for (let i = 0; i < platforms. length; i++) {
        let p = platforms[i];

        let hitTopOfPlatform =
            character.y + character.height >= p.yPos &&
            character.y + character.height <= p.yPos + p.height &&
            character.x + character.width > p.xPos &&
            character.x < p.xPos + p.width &&
            character.vy >= 0;

    if (hitTopOfPlatform) {
        character.y = p.yPos - character.height;
        character.bounce();
    }

    p.draw();

}

    character.draw();
}


