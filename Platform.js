export default class Platform {
    xPos;
    yPos;
    width;
    height;


    constructor(x, y, width, height, image) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.image = image;
    }

    draw() {
        image(this.image, this.xPos, this.yPos, this.width, this.height);
    }

    moveDown(speed = 2) {
        this.yPos += speed;
    }

    resetAbove(y, minX = 0, maxX = 410) {
        this.xPos = random(minX, maxX);
        this.yPos = y;
    }
}


