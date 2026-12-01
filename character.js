export default class Character {
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    draw() {
        rect(this.x, this.y, this.width, this.height);
    }
    
update() {
    if (keyIsDown(LEFT_ARROW)) {
        this.x -= 5;
    }
    if (keyIsDown(RIGHT_ARROW)) {
        this.x += 5;
    }
}

}

