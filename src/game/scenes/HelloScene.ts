import Phaser from 'phaser';

export class HelloScene extends Phaser.Scene {
  private helloText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'HelloScene' });
  }

  create(): void {
    this.helloText = this.add
      .text(0, 0, 'Hello World', {
        fontFamily: 'Courier New, monospace',
        fontSize: '16px',
        color: '#e0e0e0',
      })
      .setOrigin(0.5);

    this.centerText();
    this.scale.on('resize', this.centerText, this);
  }

  shutdown(): void {
    this.scale.off('resize', this.centerText, this);
  }

  private centerText = (): void => {
    const { width, height } = this.scale;
    this.helloText.setPosition(Math.floor(width / 2), Math.floor(height / 2));
  };
}
