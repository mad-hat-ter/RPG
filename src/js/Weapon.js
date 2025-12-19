export class Weapon{ 
    constructor(_name, attack, durability,  range){
        this.name = _name;
        this.attack = attack;
        this.durability = durability;
        this.init_durability = durability;
        this.range = range;
    }

    takeDamage(damage){
        if (this.durability - damage > 0){
            this.durability -= damage;
        }
        else{
            this.durability = 0
        }
    }
    getDamage(){
        if (this.isBroken() == true){
            return 0
        }
        if (this.durability >= this.init_durability*0.3){
            return this.attack
        } else{
            return this.attack/2
        }
    }

    isBroken(){
        
        if (this.durability === 0){
            return true
        } else{
            return false
        }
    }
}