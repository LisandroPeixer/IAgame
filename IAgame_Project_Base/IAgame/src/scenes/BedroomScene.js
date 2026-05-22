import Player from '../entities/Player'

export default class BedroomScene extends Phaser.Scene {
  constructor() {
    super('BedroomScene')
  }

  create() {
    this.add.text(40, 40, 'IAgame - Vertical Slice', {
      fontSize: '32px',
      color: '#ffffff'
    })

    this.add.text(40, 90, 'O menino acorda ouvindo sirenes...', {
      fontSize: '20px',
      color: '#ff5555'
    })

    this.player = new Player(this, 400, 400)

    this.cameras.main.startFollow(this.player.sprite)
  }

  update() {
    this.player.update()
  }
}