class Pacman {
    constructor() {
        this.x = 30;
        this.y = 30;
        this.speed = 2;
        this.direction = "right";
        this.score = 0;
    }

    move() {
        let newX = this.x;
        let newY = this.y;

        if (this.direction === "right") newX += this.speed;
        if (this.direction === "left") newX -= this.speed;
        if (this.direction === "up") newY -= this.speed;
        if (this.direction === "down") newY += this.speed;

        if (!isWall(newX, newY)) {
            this.x = newX;
            this.y = newY;
        }

        this.eatPellet();
    }

    eatPellet() {
        const col = Math.floor(this.x / tileSize);
        const row = Math.floor(this.y / tileSize);

        if (maze[row][col] === 0) {
            maze[row][col] = 2;
            this.score++;
        }
    }

    draw(ctx) {
        ctx.fillStyle = "yellow";
        ctx.beginPath();
        ctx.arc(this.x, this.y, 12, 0.25 * Math.PI, 1.75 * Math.PI);
        ctx.lineTo(this.x, this.y);
        ctx.fill();
    }
}
