const canvas = document.getElementById('canvas');
const ctx = canvas.getContext("2d");

ctx.strokeStyle = 'blue';
ctx.fillStyle = 'lightblue';
ctx.fillRect(0, 0, canvas.width, canvas.width);

ctx.fillStyle = 'black';



class Scene {
  /**
   *
   */
  constructor() {
    this.children = [];  
  }
  
  add(x) {
    this.children.push(x);
  }
  concat(x) {
    this.children = this.children.concat(x);
  }
  render() {
    this.children.forEach(e => e.render());
  }
}


class Player {
  /**
   *
   */
  constructor(x, y, color = null) {
    this.x = x;
    this.y = y;
    this.facingDirection = 1;  // 1 right, -1 left
    this.sprite = new PlayerSprite(this, color);
    this.ANIMATION_IDLE = 'idle';
    this.ANIMATION_JUMP = 'jump';
    this.ANIMATION_RUN = 'run';
  }

  render() {
    this.sprite.render(this.x, this.y);
  }
  update() {
  }
}

class PlayerSprite {
  /**
   *
   */
  constructor(player, color) {
    this.player = player;
    this.run = undefined;
    this.jump = undefined
    this.idle = undefined;
    this.animationStateMap = undefined;
    this.color = color;
    // Load the sprite sheet from an image file
    this.image = new Image();
    this.image.onload = () => {
      const [ idleX, runX, jumpX, width, height ] = [ 0, 20, 40, 20, 22 ];
      const black = {
        [this.player.ANIMATION_IDLE]: [idleX, 0, width, height],
        [this.player.ANIMATION_RUN]: [runX, 0, width, height], 
        [this.player.ANIMATION_JUMP]: [jumpX, 0, width, height]
      };
      const red = {
        [this.player.ANIMATION_IDLE]: [idleX, 23, width, height],
        [this.player.ANIMATION_RUN]: [runX, 23, width, height], 
        [this.player.ANIMATION_JUMP]: [jumpX, 23, width, height]
      };
      const green = {
        [this.player.ANIMATION_IDLE]: [idleX, 46, width, height],
        [this.player.ANIMATION_RUN]: [runX, 46, width, height], 
        [this.player.ANIMATION_JUMP]: [jumpX, 46, width, height]
      };
      const blue = {
        [this.player.ANIMATION_IDLE]: [idleX, 69, width, height],
        [this.player.ANIMATION_RUN]: [runX, 69, width, height], 
        [this.player.ANIMATION_JUMP]: [jumpX, 69, width, height]
      };
      const yellow = {
        [this.player.ANIMATION_IDLE]: [idleX, 92, width, height],
        [this.player.ANIMATION_RUN]: [runX, 92, width, height], 
        [this.player.ANIMATION_JUMP]: [jumpX, 92, width, height]
      };
      const colors = new Map([
        ['black', black],
        ['red', red],
        ['green', green],
        ['blue', blue],
        ['yellow', yellow]
      ])
      const coords = colors.get(this.color) ?? black;
      
      // Wait for the sprite sheet to load              
      Promise.all([
        // Cut out sprites from the sprite sheet
        createImageBitmap(this.image, ...coords[this.player.ANIMATION_IDLE]),
        createImageBitmap(this.image, ...coords[this.player.ANIMATION_RUN]),
        createImageBitmap(this.image, ...coords[this.player.ANIMATION_JUMP]),
      ]).then((sprites) => {
        this.idle = sprites[0];
        this.run = sprites[1];
        this.jump = sprites[2];

        this.animationStateMap = new Map([
          [this.player.ANIMATION_RUN, this.run],
          [this.player.ANIMATION_JUMP, this.jump],
          [this.player.ANIMATION_IDLE, this.idle]
        ]);
      });
    };
    // load image
    this.image.src = "src/assets/characters/player.png";


  }

  render() {
    if (!this.animationStateMap) {
      console.log('Player Sprite has not loaded yet');
      return;
    }

    const sprite = this.animationStateMap.get(this.player.animationState) ?? this.idle;
    
    if (this.player.facingDirection < 0) {
      ctx.scale(-1, 1);  // invert x
      // need to make a new x Position because scaling flips the whole thing around
      const scaledPos = -1 * (this.player.x + sprite.width);  
      ctx.drawImage(sprite, scaledPos, this.player.y);
      // Reset current transformation matrix to the identity matrix. Whatever that means.
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    } else {
      ctx.drawImage(sprite, this.player.x, this.player.y);
    }
  }
}

const player = new Player(50, 50);
const player2 = new Player(100, 50, 'red');

const scene = new Scene();
scene.add(player);
scene.add(player2);
setTimeout(() => {
  scene.render();
}, 1000);

/*
flip. set scale to -1, then also drawimage with negative value
ctx.scale(-1, 1);
ctx.drawImage(sprites[2], -60, 0);
// Reset current transformation matrix to the identity matrix
ctx.setTransform(1, 0, 0, 1, 0, 0);
*/