export default class Player {
  constructor(scene, x, y) {
    this.scene = scene

    this.sprite = scene.add.rectangle(x, y, 40, 80, 0x00ffcc)

    scene.physics.add.existing(this.sprite)

    this.body = this.sprite.body

    this.speed = 250

    this.keys = scene.input.keyboard.createCursorKeys()
  }

  update() {
    this.body.setVelocity(0)

    if (this.keys.left.isDown) {
      this.body.setVelocityX(-this.speed)
    }

    if (this.keys.right.isDown) {
      this.body.setVelocityX(this.speed)
    }

    if (this.keys.up.isDown) {
      this.body.setVelocityY(-this.speed)
    }

    if (this.keys.down.isDown) {
      this.body.setVelocityY(this.speed)
    }
  }
}