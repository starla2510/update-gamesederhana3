const canvas = document.querySelector("canvas");
const board = canvas.getContext("2d");

// Ukuran canvas
canvas.width = DISPLAY_PIXEL.WIDTH * ASPECT_RATIO.WIDTH;
canvas.height = DISPLAY_PIXEL.HEIGHT * ASPECT_RATIO.HEIGHT;

// Properti player
const playerProperty = {
  width: 100,
  height: 100,
  speed: 8,
  imageSrc: "src/style/assets/cr-removebg-preview.png",
  position: { x: 0, y: 0 },
};

// Object game
const ground = new Ground(
  "src/style/assets/bg.jpeg",
  canvas.width,
  canvas.height
);

const player = new Player(playerProperty);

// Animasi utama
function animate() {
  ground.create();
  player.create();
  player.update();
  requestAnimationFrame(animate);
}

// 🎯 Keydown → gerak & lompat
window.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp" :
    case " ":
      player.jump();
      break;
    case "ArrowLeft":
      player.moveLeft();
      break;
    case "ArrowRight":
      player.moveRight();
      break;
  }
});

// 🎯 Keyup → berhenti
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    player.stopMove();
  }
});

animate();
