var config = {
    type: Phaser.AUTO,
    width: 792,
    height: 448,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {y: 500},
            debug: true
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);
let direction = "right";
let cursors;
let wizard;
let platform;

function preload (){
    this.load.image('background', 'Assets/Background/layers/parallax-demon-woods-bg.png')
    this.load.image('backgroundClose', 'Assets/Background/layers/parallax-demon-woods-close-trees.png')
    this.load.image('backgroundFar', 'Assets/Background/layers/parallax-demon-woods-far-trees.png')
    this.load.image('backgroundMid', 'Assets/Background/layers/parallax-demon-woods-mid-trees.png')
    this.load.image('backgroundGrass', 'Assets/Background/Big-bar.png')
    this.load.image('obstacleGrass', 'Assets/Background/Small-bar.png')
    this.load.spritesheet('WizardR', 'Assets/BlueWizard/WizardR.png', {frameWidth: 1030/4, frameHeight: 1288/5})
    this.load.spritesheet('WizardL', 'Assets/BlueWizard/WizardL.png', {frameWidth: 1030/4, frameHeight: 1288/5})
    this.load.spritesheet('WizardWalkR', 'Assets/BlueWizard/Wizard_WalkR.png', {frameWidth: 1030/4, frameHeight: 1288/5})
    this.load.spritesheet('WizardWalkL', 'Assets/BlueWizard/Wizard_WalkL.png', {frameWidth: 1030/4, frameHeight: 1288/5})
}

function create (){
    this.add.image(240, 136, 'background').setScale(2.3)
    this.add.image(240, 136, 'backgroundFar').setScale(2.3)
    this.add.image(240, 136, 'backgroundMid').setScale(2.3)
    this.add.image(240, 136, 'backgroundClose').setScale(2.3)

    platform = this.physics.add.staticGroup();
    platform.create(635, 430, 'backgroundGrass');
    platform.create(168, 430, 'backgroundGrass');
    platform.create(390, 210, 'obstacleGrass');

    this.anims.create({
        key: 'WizardR',
        frameRate: 10,
        frames: this.anims.generateFrameNumbers("WizardR", {start: 0, end: 14}),
        repeat: -1
    });

    this.anims.create({
        key: 'WizardL',
        frameRate: 10,
        frames: this.anims.generateFrameNumbers("WizardL", {start: 0, end: 14}),
        repeat: -1
    });

    this.anims.create({
        key: 'WizardWalkR',
        frameRate: 10,
        frames: this.anims.generateFrameNumbers("WizardWalkR", {start: 0, end: 14}),
        repeat: -1
    })

    this.anims.create({
        key: 'WizardWalkL',
        frameRate: 10,
        frames: this.anims.generateFrameNumbers("WizardWalkL", {start: 0, end: 14}),
        repeat: -1
    })

    wizard = this.physics.add.sprite(50, 370, "WizardR");
    wizard.setScale(0.7);
    wizard.setCollideWorldBounds(true);
    wizard.play("WizardR");

    cursors = this.input.keyboard.createCursorKeys()

    this.physics.add.collider(wizard, platform);
    
}

function update (){
    if (cursors.right.isDown){
        direction = "right";
        wizard.setVelocityX(160);
        wizard.play("WizardWalkR", true);
    } else if (cursors.left.isDown){
        direction = "left"
        wizard.setVelocityX(-160);
        wizard.play("WizardWalkL", true)
    } else {
        wizard.setVelocityX(0);
        if (direction == "right"){
            wizard.play("WizardR", true)
        } else {
            wizard.play("WizardL", true)
        }
    }

    if (cursors.space.isDown){
        wizard.setVelocityY(-350)
    }
}