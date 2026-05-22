export default class Zombie {
  constructor(scene, x, y) {
    this.scene = scene

    this.sprite = scene.add.rectangle(x, y, 40, 80, 0xaa0000)

    scene.physics.add.existing(this.sprite)
  }
}