import {Arm} from './Arm.js';
import {Knife} from './Knife.js';

export class Player{
    constructor (_name, position){
        this.life = 100
        this.magic = 20
        this.speed = 1
        this.attack = 10
        this.agility = 5
        this.luck = 10
        this.description = 'Игрок'
        this.weapon = new Arm()
        this.position = position
        this.name = _name
    }

    getLuck(){
        return (Math.random() * 100 + 1 + this.luck) / 100
    }

    getDamage(distance){
        if (distance > this.weapon.range){
            return 0
        }
        return (this.attack + this.weapon.getDamage()) *  this.getLuck() / distance
    }

    takeDamage(damage){
        if (this.life - damage < 0){
            this.life = 0
        } else {
            this.life -= damage
        }
    }

    isDead(){
        if (this.life === 0){
            return true
        } else{
            return false
        }        
    }

    moveLeft(distance){
        if (distance > this.speed){
            this.position -= this.speed
        } else{
            this.position -= distance
        }
    }

    moveRight(distance){
        if (distance > this.speed){
            this.position += this.speed
        } else{
            this.position += distance
        }
    }
    move(distance){
        if (distance<0){
            this.moveRight(Math.abs(distance))
        } else{
            this.moveLeft(distance)
        }
    }


    isAttackBlocked(){
        if (this.getLuck() > (100 - this.luck)/100){
            return true
        }
        return false
    }

    dodged(){
        if (this.getLuck() > (100 - this.agility - this.speed * 3) / 100){
            return true
        }
        return false
    }

    takeAttack(damage){
        this.checkWeapon()
        if (this.isAttackBlocked() === true){
            this.weapon.takeDamage(damage)
            return 0
        } else{
            if (this.dodged() === true){
                return 0
            } else{
                this.takeDamage(damage)
                return damage
            }
        }
    }

    checkWeapon(){
        if (this.weapon.isBroken() === true){
            if (this.weapon._name !== 'Нож'){
                this.weapon = new Knife()
            } else{
                this.weapon = new Arm()
            }
            return true
        }
        return false
    }
    tryAttack(enemy){
        this.checkWeapon()
        let distance = Math.abs(this.position - enemy.position)
        if (distance > this.weapon.range){
            return 0
        }
        this.weapon.takeDamage(10 * this.getLuck())
        if (distance === 0){
            enemy.moveRight(1)
            enemy.takeAttack(2*this.getDamage(1))
            return 0
        }  
        enemy.takeAttack(this.getDamage(distance))
        return 0
    }

    chooseEnemy(players){
        players = players.filter((player) => (player !== this && player.life !== 0));
        if (players.length === 0){
            return null
        }
        return players.reduce((a, b) => {if (a.life <= b.life){return a} return b});
    }

    moveToEnemy(enemy){
        if (enemy === null){
            return 0
        } else{ 
            this.move(this.position - enemy.position)
        } 
    }

    turn(players){
        if (this.isDead()){
            return null
        }
        let enemy = this.chooseEnemy(players)
        if (enemy === null){
            return null
        }
        this.moveToEnemy(enemy)
        this.tryAttack(enemy)
        return enemy
    }

}