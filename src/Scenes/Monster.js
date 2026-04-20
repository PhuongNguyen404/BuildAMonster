class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my; 
        my.sprite.armL = this.add.sprite(this.bodyX - 80, this.bodyY +30, "monsterParts", "arm_greenA.png");
        my.sprite.armR = this.add.sprite(this.bodyX + 80, this.bodyY +30, "monsterParts", "arm_greenA.png");
        my.sprite.armL.flipX = true;

        my.sprite.legL = this.add.sprite(this.bodyX - 25, this.bodyY + 80, "monsterParts", "leg_greenA.png");
        my.sprite.legR = this.add.sprite(this.bodyX + 25, this.bodyY + 80, "monsterParts", "leg_greenA.png");
        my.sprite.legL.flipX = true;  // create an alias to this.my for readability

        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.eye1 = this.add.sprite(this.bodyX - 30, this.bodyY - 20, "monsterParts", "eye_human_green.png");
        my.sprite.eye2 = this.add.sprite(this.bodyX + 30, this.bodyY - 20, "monsterParts", "eye_human_green.png");

        my.sprite.smile = this.add.sprite(this.bodyX, this.bodyY + 20, "monsterParts", "mouth_closed_happy.png");

        my.sprite.fangs = this.add.sprite(this.bodyX, this.bodyY + 20, "monsterParts", "mouth_closed_fangs.png");
        my.sprite.fangs.visible = false;



        my.sprite.horn = this.add.sprite(this.bodyX, this.bodyY - 80, "monsterParts", "detail_green_horn_large.png");
        my.sprite.antenna = this.add.sprite(this.bodyX, this.bodyY - 110, "monsterParts", "detail_green_antenna_small.png");

        this.AKey = this.input.keyboard.addKey('A');
        this.DKey = this.input.keyboard.addKey('D');
        this.SKey = this.input.keyboard.addKey('S');
        this.FKey = this.input.keyboard.addKey('F');



        
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        if (Phaser.Input.Keyboard.JustDown(this.SKey)) {
            my.sprite.smile.visible = true;
            my.sprite.fangs.visible = false;
        }

        if (Phaser.Input.Keyboard.JustDown(this.FKey)) {
            my.sprite.smile.visible = false;
            my.sprite.fangs.visible = true;
        }

        let speed = 2;

        if (this.AKey.isDown && !this.DKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x -= speed;
            }
        }

        if (this.DKey.isDown && !this.AKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x += speed;
            }
        }

       
    }

}