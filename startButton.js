export default class Button {
    constructor(x, y, width, height, label) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.label = label;
    }

    isInside(px, py) {
        return (
            px >= this.x &&
            px <= this.x + this.width &&
            py >= this.y &&
            py <= this.y + this.height
        );
    }

    draw(px, py) {
        const isHovering = this.isInside(px, py);

        push();
        fill(isHovering ? "#4ade80" : "#22c55e");
        rect(this.x, this.y, this.width, this.height, 8);

        fill("black");
        textAlign(CENTER, CENTER);
        textSize(20);
        text(this.label, this.x + this.width / 2, this.y + this.height / 2);
        pop();
    }
}