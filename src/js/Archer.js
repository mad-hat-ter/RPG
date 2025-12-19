import {Player} from './Player.js';
import {Bow} from './Bow.js';

export class Archer extends Player{
    constructor(_name, position){
        super(_name, position)
        this.life = 80
        this.magic = 35
        this.attack = 5
        this.agility = 10
        this.description = 'Лучник'
        this.weapon = new Bow()
    }
    getDamage(distance){
        if (distance > this.weapon.range){
            return 0
        }
        return Math.floor((this.attack + this.weapon.getDamage()) *  this.getLuck() * distance / this.weapon.range)
    }
}