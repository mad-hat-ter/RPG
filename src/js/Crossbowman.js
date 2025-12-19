import {Archer} from './Archer.js';
import {LongBow} from './LongBow.js';

export class Crossbowman extends Archer{
    constructor(_name, position){
        super(_name, position)
        this.life = 85
        this.attack = 8
        this.agility = 20
        this.luck = 15
        this.description = 'Арбалетчик'
        this.weapon = new LongBow()
    }
}