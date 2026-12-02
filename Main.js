import Character from './character.js';
import Platform from './platform.js';

let character;
let platform;

function setup() {
    createCanvas(500, 500);
    character = new Character(225, 225, 50, 50);
    platform = new Platform(40, 150,90, 20);
}

function draw() {
    background("blue");

    platform.draw();
    

    character.draw();
    character.update();


}
