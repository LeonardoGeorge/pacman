class Ghost {
    constructor(color) {
        this.x = 300;
        this.y = 300;
        this.speed = 1.5;
        this.color = color;
        this.frightened = false;
        this.frightenedTimer = 0;
    }

    update(pacman) {
        // Modo frightened
        if (this.frightened) {
            this.speed = 0.8;
            this.color = "cyan";
            this.frightenedTimer--;

            if (this.frightenedTimer <= 0) {
                this.frightened = false;
                this.speed = 1.5;
                this.color = "red";
            }
        }

        // Movimento simples (segue o Pac-Man)
        let dx = pacman.x - this.x;
        let dy = pacman.y - this.y;

        if (Math.abs(dx) > Math.abs(dy)) {
            this.x += dx > 0 ? this.speed : -this.speed;
        } else {
            this.y += dy > 0 ? this.speed : -this.speed;
        }
    }

    triggerFrightened() {
        this.frightened = true;
        this.frightenedTimer = 600; // 10 segundos
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 12, Math.PI, 0);
        ctx.lineTo(this.x + 12, this.y + 12);
        ctx.lineTo(this.x - 12, this.y + 12);
        ctx.closePath();
        ctx.fill();
    }
}
