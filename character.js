export default class Character {
    constructor(x, y, width, height, image) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.vy = 0;
        this.image = image;
    }

    draw() {
        image(this.image, this.x, this.y, this.width, this.height);
    }

    update() {
        if (keyIsDown(LEFT_ARROW)) {
            this.x -= 5;
        }
        if (keyIsDown(RIGHT_ARROW)) {
            this.x += 5;
        }
        this.y += this.vy;
        this.constrainToCanvas();
    }

    constrainToCanvas() {
        // Left & right walls
        if (this.x < 0) {
            this.x = 0;
        } else if (this.x + this.width > width) {
            this.x = width - this.width;
        }

        // Top ceiling
        if (this.y < 0) {
            this.y = 0;
            if (this.vy < 0) {
                this.vy = 0;
            }
        }

        // Bottom floor
        if (this.y + this.height > height) {
            this.y = height - this.height;
            if (this.vy > 0) {
                this.vy = 0;
            }
        }

        if (this.y + this.height >= height) {
            this.dead = true;
        }
    }

    fall() {
        this.vy += 0.2;
    }

    bounce() {
            this.vy = -3;
    }

    
}

