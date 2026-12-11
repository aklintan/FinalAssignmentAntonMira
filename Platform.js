export default class Platform {
    xPos;
    yPos;
    width;
    height;


    constructor(x, y, width, height, image, type = "normal") {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.image = image;
        this.type = type;
        this.moveDirection = 1;
        this.moveSpeed = 2;
        this.broken = false;
    }

    draw() {
        if (!this.broken) {
            image(this.image, this.xPos, this.yPos, this.width, this.height);
        }
    }

     moveDown(speed = 2) {
        this.yPos += speed;
    }

    moveSideways() {
        if (this.type === "moving") {
            this.xPos += this.moveDirection * this.moveSpeed;
        
            if (this.xPos <= 0 || this.xPos + this.width >= width) {
                this.moveDirection *= -1;
            }
        }
    }

    breakPlatform() {
        if (this.type === "breaking") {
            this.broken = true;
        }
    }

    resetAbove(y, minX = 0, maxX = 410) {
        this.xPos = random(minX, maxX);
        this.yPos = y;
        this.broken = false;
    }
}


