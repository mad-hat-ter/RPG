import {Player} from './Player.js';
import {Staff} from './Staff.js';

export class Mage extends Player{
    constructor(_name, position){
        super(_name, position)
        this.life = 70
        this.magic = 100
        this.init_magic = 100
        this.attack = 5
        this.agility = 8
        this.description = 'Маг'
        this.weapon = new Staff()
    }

    takeDamage(damage){
        if(this.magic > this.init_magic*0.5){
            if (this.life - damage/2 < 0){
                this.life = 0
            } else {
                this.life -= damage/2
            }   
            if (this.magic - 12 < 0){
                this.magic = 0
            } else {
                this.magic -= 12
            }            
        } else{
            if (this.life - damage < 0){
                this.life = 0
            } else {
                this.life -= damage
            }           
        }
    }
}