import {Player} from './Player.js';
import {Sword} from './Sword.js';

export class Warrior extends Player{
    constructor(_name, position){
        super(_name, position)
        this.life = 120
        this.init_life = 120
        this.speed = 2
        this.attack = 10
        this.description = 'Воин'
        this.weapon = new Sword()
    }
    takeDamage(damage){
        if (this.isDead()){
            return 0
        }
        if(this.life < this.init_life*0.5 && this.getLuck() > 0.8 && this.magic !== 0){
            if (this.magic - damage < 0){
                this.magic = 0
            } else {
                this.magic -= damage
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
