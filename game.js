const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const pacman = new Pacman();
const ghost = new Ghost("green");

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") pacman.direction = "right";
    if (e.key === "ArrowLeft") pacman.direction = "left";
    if (e.key === "ArrowUp") pacman.direction = "up";
    if (e.key === "ArrowDown") pacman.direction = "down";

    // Ativar modo frightened (tecla F)
    if (e.key === "f") ghost.triggerFrightened();
});

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawMaze(ctx);
    pacman.move();
    pacman.draw(ctx);

    ghost.update(pacman);
    ghost.draw(ctx);

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + pacman.score, 10, 610);

    requestAnimationFrame(gameLoop);
}

gameLoop();
