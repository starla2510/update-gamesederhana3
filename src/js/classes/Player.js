class Player {
  constructor(props) {
    this.width = props.width;
    this.height = props.height;
    this.speed = props.speed;
    this.position = { x: props.position.x, y: props.position.y };
    this.velocity = { x: 0, y: 0 };
    this.heightJump = 100;
    this.grafity = 0.5;
    this.onGround = false;
    this.facingRight = true; // arah default

    // Load image karakter
    this.image = new Image();
    this.image.src = props.imageSrc;
  }

  jump() {
    if (this.onGround) {
      this.velocity.y = -Math.sqrt(2 * this.grafity * this.heightJump);
      this.onGround = false;
    }
  }

  moveRight() {
    this.velocity.x = this.speed;
    this.facingRight = true;
  }

  moveLeft() {
    this.velocity.x = -this.speed;
    this.facingRight = false;
  }

  stopMove() {
    this.velocity.x = 0;
  }

  update() {
    const ground = canvas.height - this.height - 50;
    const rightWall = canvas.width - this.width;

    this.velocity.y += this.grafity;
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    // Cek tanah
    if (this.position.y >= ground) {
      this.position.y = ground;
      this.velocity.y = 0;
      this.onGround = true;
    } else {
      this.onGround = false;
    }

    // Cek tembok kiri
    if (this.position.x <= 0) {
      this.position.x = 0;
    }

    // Cek tembok kanan
    if (this.position.x >= rightWall) {
      this.position.x = rightWall;
    }
  }

  create() {
    board.save();

    if (!this.facingRight) {
      // Mirror gambar jika menghadap kiri
      board.scale(-1, 1);
      board.drawImage(
        this.image,
        -this.position.x - this.width, // posisi terbalik
        this.position.y,
        this.width,
        this.height
      );
    } else {
      board.drawImage(
        this.image,
        this.position.x,
        this.position.y,
        this.width,
        this.height
      );
    }

    board.restore();
  }
}
