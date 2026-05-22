export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene')
  }

  preload() {
    this.load.image('bedroom', 'https://labs.phaser.io/assets/skies/deepblue.png')
  }

  create() {
    this.scene.start('BedroomScene')
  }
}