import Phaser from 'phaser'
import BootScene from './scenes/BootScene'
import BedroomScene from './scenes/BedroomScene'

const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  pixelArt: true,
  backgroundColor: '#000000',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [
    BootScene,
    BedroomScene
  ]
}

new Phaser.Game(config)