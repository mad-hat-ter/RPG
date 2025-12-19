import {Warrior} from './Warrior.js';
import {Axe} from './Axe.js';

export class Dwarf extends Warrior{
    constructor(_name, position){
        super(_name, position)
        this.life = 130
        this.init_life = 130
        this.attack = 15
        this.luck = 20
        this.description = 'Гном'
        this.weapon = new Axe()
        this.attack_count = 0
    }
    takeDamage(damage){
        this.attack_count += 1
        let luck = this.getLuck()
        if (this.attack_count % 6 ==0 && luck > 0.5){
            damage = damage/2
        }
        if(this.life < this.init_life*0.5 && luck > 0.8 && this.magic != 0){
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