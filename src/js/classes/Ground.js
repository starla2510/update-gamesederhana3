class Ground {
    constructor(image, width, height) {
      this.image = new Image();
      this.image.src = image;
      this.width = width;
      this.height = height;
      this.position = { x: 0, y: 0 };
      console.log("Ground siap");
    }
  
    create() {
      // Background memenuhi canvas
      board.drawImage(this.image, this.position.x, this.position.y, this.width, this.height);
    }
  }
  