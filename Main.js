import Character from './character.js';

let character;

function setup() {
    createCanvas(500, 500);
    character = new Character(225, 225, 50, 50);
}

function draw() {
    background("blue");
    character.draw();
    character.update();
}
