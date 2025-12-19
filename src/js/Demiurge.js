import {Mage} from './Mage.js';
import {StormStaff} from './StormStaff.js';

export class Demiurge extends Mage{
    constructor(_name, position){
        super(_name, position)
        this.life = 80
        this.magic = 120
        this.init_magic = 120
        this.attack = 6
        this.luck = 12
        this.description = 'Демиург'
        this.weapon = new StormStaff()
    }
    getDamage(distance){
        if (distance > this.weapon.range){
            return 0
        }
        if (this.magic > 0 && this.getLuck() > 0.6){
            return Math.floor( 1.5 * (this.attack + this.weapon.getDamage()) *  this.getLuck() / distance)
        }
        return Math.floor((this.attack + this.weapon.getDamage()) *  this.getLuck() / distance)
    }

}