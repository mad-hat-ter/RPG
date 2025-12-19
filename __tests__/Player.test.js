import { Player } from '../src/js/Player.js';
import { Arm } from '../src/js/Arm.js';
import { Sword } from '../src/js/Sword.js';
import { Knife } from '../src/js/Knife.js'; 

describe('Player Class', () => {
  let player;
  let mockMathRandom;

  beforeEach(() => {
    player = new Player('ТестИгрок', 0);
    mockMathRandom = jest.spyOn(Math, 'random').mockReturnValue(0.5);
  });

  afterEach(() => {
    mockMathRandom.mockRestore(); 
  });

  test('player', () => {
    expect(player.name).toBe('ТестИгрок');
    expect(player.life).toBe(100);
    expect(player.magic).toBe(20);
    expect(player.speed).toBe(1);
    expect(player.attack).toBe(10);
    expect(player.agility).toBe(5);
    expect(player.luck).toBe(10);
    expect(player.description).toBe('Игрок');
    expect(player.weapon).toBeInstanceOf(Arm);
    expect(player.position).toBe(0);
  });


  describe('getDamage()', () => {
    let oldWeapon;
    beforeEach(() => {
        oldWeapon = player.weapon;
        player.weapon = new Sword(); 
        player.weapon.getDamage = jest.fn(() => 25);
        player.getLuck = jest.fn(() => 0.6);
    });

    afterEach(() => {
        player.weapon = oldWeapon;
        jest.restoreAllMocks();
    });

    test('distance > weapon range', () => {
      player.weapon.range = 1;
      expect(player.getDamage(2)).toBe(0);
    });

    test('damage Player', () => {
      expect(player.getDamage(1)).toBe(21);
    });

    test('distance Player', () => {
      player.weapon.range = 5;
      expect(player.getDamage(2)).toBe(10.5);
    });
  });

  describe('takeDamage()', () => {
    test('life', () => {
      player.takeDamage(10);
      expect(player.life).toBe(90);
    });

    test('not decrease life < 0', () => {
      player.takeDamage(150);
      expect(player.life).toBe(0);
    });

  });

  describe('isDead()', () => {
    test('life > 0', () => {
      expect(player.isDead()).toBe(false);
    });

    test('life = 0', () => {
      player.life = 0;
      expect(player.isDead()).toBe(true);
    });
  });

  describe('movement', () => {
    test('moveLeft', () => {
      player.position = 10;
      player.moveLeft(5);
      expect(player.position).toBe(9);
    });

    test('moveRight', () => {
      player.position = 10;
      player.moveRight(5);
      expect(player.position).toBe(11);
    });

  });

  describe('isAttackBlocked()', () => {
    test('luck is high', () => {
      player.luck = 50;
      mockMathRandom.mockReturnValue(0.5);
      expect(player.isAttackBlocked()).toBe(true);
    });

    test('luck is not high', () => {
      player.luck = 0; 
      mockMathRandom.mockReturnValue(0.5); 
      expect(player.isAttackBlocked()).toBe(false);
    });
  });

  describe('dodged()', () => {
    test('dodging', () => {
      player.agility = 30;
      player.speed = 10; 
      mockMathRandom.mockReturnValue(0.5);
      expect(player.dodged()).toBe(true);
    });

    test('dodging', () => {
      player.agility = 0;
      player.speed = 0;
      mockMathRandom.mockReturnValue(0.5);
      expect(player.dodged()).toBe(false);
    });
  });

  describe('checkWeapon()', () => {
    test('broke weapon', () => {
      const brokenSword = new Sword();
      brokenSword.durability = 0;
      player.weapon = brokenSword;
      player.checkWeapon();
      expect(player.weapon).toBeInstanceOf(Knife);
    });

    test('weapon is not broken', () => {
      const workingSword = new Sword();
      workingSword.durability = 10;
      player.weapon = workingSword;
      player.checkWeapon();
      expect(player.weapon).toBe(workingSword);
    });
  });

  describe('takeAttack(enemy, damage)', () => {
    let attackingPlayer;
    beforeEach(() => {
        attackingPlayer = new Player('Атакующий', 1);
        player.checkWeapon = jest.fn();
        player.takeDamage = jest.fn();
    });
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test('checkWeapon', () => {
        player.takeAttack(attackingPlayer, 10);
        expect(player.checkWeapon).toHaveBeenCalled();
    });

    test('block attack', () => {
      jest.spyOn(player, 'isAttackBlocked').mockReturnValue(true);
      player.takeAttack(attackingPlayer, 10);
      expect(player.takeDamage).not.toHaveBeenCalled();
      expect(player.isAttackBlocked()).toBe(true);
    });

    test('dodge', () => {
      jest.spyOn(player, 'isAttackBlocked').mockReturnValue(false); 
      jest.spyOn(player, 'dodged').mockReturnValue(true); 
      player.takeAttack(attackingPlayer, 10);
      expect(player.takeDamage).not.toHaveBeenCalled();
      expect(player.isAttackBlocked()).toBe(false); 
    });

    test('neither blocked nor dodged', () => {
      jest.spyOn(player, 'isAttackBlocked').mockReturnValue(false);
      jest.spyOn(player, 'dodged').mockReturnValue(false);
      player.takeAttack(attackingPlayer, 10);
      expect(player.dodged()).toBe(false);
    });

    test('attack is blocked', () => {
        jest.spyOn(player, 'isAttackBlocked').mockReturnValue(true);
        expect(player.takeAttack(attackingPlayer, 10)).toBe(0);
    });

    test('attack is dodged', () => {
        jest.spyOn(player, 'isAttackBlocked').mockReturnValue(false);
        jest.spyOn(player, 'dodged').mockReturnValue(true);
        expect(player.takeAttack(attackingPlayer, 10)).toBe(0);
    });

  });

  describe('tryAttack(enemy)', () => {
    let enemy;
    let oldWeapon;

    beforeEach(() => {
      enemy = new Player('Враг', 5);
      player.position = 0;
      oldWeapon = player.weapon;
      player.weapon = new Sword(); 
      player.weapon.takeDamage = jest.fn(); 
      enemy.takeAttack = jest.fn(); 
      player.getDamage = jest.fn(() => 20); 
      player.getLuck = jest.fn(() => 0.5); 
      player.checkWeapon = jest.fn(); 
    });

    afterEach(() => {
      player.weapon = oldWeapon;
      jest.restoreAllMocks();
    });

    test('checkWeapon', () => {
        player.tryAttack(enemy);
        expect(player.checkWeapon).toHaveBeenCalled();
    });

    test('distance > range', () => {
      player.weapon.range = 1;
      player.position = 0;
      enemy.position = 5; 
      player.tryAttack(enemy);
      expect(enemy.takeAttack).not.toHaveBeenCalled();
    });

    test('double damage', () => {
        player.takeAttack = jest.fn(); 
        player.getDamage.mockReturnValue(10); 
        player.tryAttack(player);
        expect(player.position).toBe(1); 
        expect(player.weapon.takeDamage).toHaveBeenCalled();
    });

    test('enemy.takeAttack', () => {
      player.weapon.range = 10;
      player.position = 0;
      enemy.position = 5; 
      player.tryAttack(enemy);
      expect(player.weapon.takeDamage).toHaveBeenCalledWith(10 * 0.5);
    });

    test('enemy.takeAttack returns 0', () => {
        enemy.takeAttack.mockReturnValue(0); 
        player.weapon.range = 10;
        player.position = 0;
        enemy.position = 5;
        player.tryAttack(enemy);
    });
  });

  describe('chooseEnemy(players)', () => {
    let player1, player2, player3, player4;

    beforeEach(() => {
      player1 = new Player('P1',3); player1.life = 100; player1.position = 1;
      player2 = new Player('P2',4); player2.life = 50;  player2.position = 5;
      player3 = new Player('P3',5); player3.life = 80;  player3.position = 10;
      player4 = new Player('P4',6); player4.life = 0;   player4.position = 15; 
    });

    test('alive players', () => {
      const players = [player1];
      expect(player1.chooseEnemy(players)).toBeNull();
    });

    test('players are dead', () => {
        const players = [player1, player4];
        expect(player1.chooseEnemy(players)).toBeNull();
    });

    test('enemy', () => {
      const players = [player1, player2, player3];
      const chosen = player1.chooseEnemy(players);
      expect(chosen).toBe(player2); 
    });

    test('enemies', () => {
      player2.life = 80;
      const players = [player1, player2, player3]; 
      const chosen = player1.chooseEnemy(players);
      expect(chosen).toBe(player2); 
    });
  });

  describe('moveToEnemy(enemy)', () => {
    let enemy;

    beforeEach(() => {
      enemy = new Player('Враг', 10);
      player.position = 0;
      player.speed = 1;
      player.weapon.range = 2; 
    });

    test('(distance > weapon.range / 2)', () => {
      player.moveToEnemy(enemy); 
      expect(player.position).toBe(1);
    });

    test('negative distance', () => {
      player.position = 10;
      enemy.position = 0;
      player.moveToEnemy(enemy); 
      expect(player.position).toBe(9);
    });

    test('(distance <= weapon.range / 2)', () => {
      player.position = 0;
      enemy.position = 1; 
      player.moveToEnemy(enemy);
      expect(player.position).toBe(1);
    });

    test('enemy is null', () => {
      const initialPosition = player.position;
      player.moveToEnemy(null);
      expect(player.position).toBe(initialPosition);
    });
  });

  describe('turn(players)', () => {
    let player1, player2, player3;

    beforeEach(() => {
      player1 = new Player('P1', 0);
      player2 = new Player('P2', 5);
      player3 = new Player('P3', 10);

      player1.chooseEnemy = jest.fn(() => player2);
      player1.moveToEnemy = jest.fn();
      player1.tryAttack = jest.fn();
      player1.isDead = jest.fn(() => false);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test('player is dead', () => {
      player1.isDead.mockReturnValue(true);
      player1.turn([player1, player2]);
      expect(player1.chooseEnemy).not.toHaveBeenCalled();
    });

    test('no target found', () => {
      player1.chooseEnemy.mockReturnValue(null);
      player1.turn([player1, player2]);
      expect(player1.moveToEnemy).not.toHaveBeenCalled();
      expect(player1.tryAttack).not.toHaveBeenCalled();
    });

    test('try attack', () => {
      const players = [player1, player2, player3];
      player1.turn(players);
      expect(player1.chooseEnemy).toHaveBeenCalledWith(players);
      expect(player1.moveToEnemy).toHaveBeenCalledWith(player2);
      expect(player1.tryAttack).toHaveBeenCalledWith(player2);
    });
  });
});