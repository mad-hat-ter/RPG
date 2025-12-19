import { Player } from '../src/js/Player.js';
import { Archer } from '../src/js/Archer.js';
import { Warrior } from '../src/js/Warrior.js';
import { Mage } from '../src/js/Mage.js';
import { Dwarf } from '../src/js/Dwarf.js';
import { Crossbowman } from '../src/js/Crossbowman.js';
import { Demiurge } from '../src/js/Demiurge.js';
import { Bow } from '../src/js/Bow.js';
import { Sword } from '../src/js/Sword.js';
import { Staff } from '../src/js/Staff.js';
import { Axe } from '../src/js/Axe.js';
import { LongBow } from '../src/js/LongBow.js';
import { StormStaff } from '../src/js/StormStaff.js';

describe('Player Subclasses', () => {
  let mockMathRandom;

  beforeEach(() => {
    mockMathRandom = jest.spyOn(Math, 'random').mockReturnValue(0.5);
  });

  afterEach(() => {
    mockMathRandom.mockRestore();
  });

  describe('Archer', () => {
    let archer;
    beforeEach(() => {
      archer = new Archer('Леголас', 0);
      archer.weapon.getDamage = jest.fn(() => 10);
    });

    test('Archer', () => {
      expect(archer).toBeInstanceOf(Player);
      expect(archer.description).toBe('Лучник');
      expect(archer.life).toBe(80);
      expect(archer.magic).toBe(35);
      expect(archer.attack).toBe(5);
      expect(archer.agility).toBe(10);
      expect(archer.weapon).toBeInstanceOf(Bow);
    });

    test('getDamage() Archer', () => {
      archer.getLuck = jest.fn(() => 0.6);
      archer.weapon.range = 3;
      expect(archer.getDamage(2)).toBe(6);
      expect(archer.getDamage(4)).toBe(0);
    });
  });

  describe('Warrior', () => {
    let warrior;
    beforeEach(() => {
      warrior = new Warrior('Арагорн', 0);
      warrior.init_life = 120;
    });

    test('Warrior', () => {
      expect(warrior).toBeInstanceOf(Player);
      expect(warrior.description).toBe('Воин');
      expect(warrior.life).toBe(120);
      expect(warrior.init_life).toBe(120);
      expect(warrior.speed).toBe(2);
      expect(warrior.attack).toBe(10);
      expect(warrior.weapon).toBeInstanceOf(Sword);
    });

    describe('takeDamage()', () => {
      let superTakeDamageSpy;

      beforeEach(() => {
        superTakeDamageSpy = jest.spyOn(Player.prototype, 'takeDamage');
      });

      afterEach(() => {
        superTakeDamageSpy.mockRestore();
      });

      test('damage if life is high', () => {
        warrior.life = 100; 
        warrior.getLuck = jest.fn(() => 0.9); 
        warrior.takeDamage(10);
        expect(warrior.magic).toBe(20); 
      });

      test('damage if luck is low', () => {
        warrior.life = 50; 
        warrior.getLuck = jest.fn(() => 0.7); 
        warrior.takeDamage(10);
        expect(warrior.magic).toBe(20);

      });

      test('life < 50% and luck > 0.8', () => {
        warrior.life = 50;
        warrior.getLuck = jest.fn(() => 0.9); 
        warrior.takeDamage(10);
        expect(warrior.magic).toBe(10); 
      });

      test('magic and rest', () => {
        warrior.life = 50;
        warrior.magic = 5; 
        warrior.getLuck = jest.fn(() => 0.9);
        warrior.takeDamage(10);
        expect(warrior.magic).toBe(0);
      });

      test('warrior is dead', () => {
        warrior.life = 0;
        warrior.magic = 10;
        warrior.getLuck = jest.fn(() => 0.9);
        warrior.takeDamage(10);
        expect(warrior.magic).toBe(10);
      });
    });
  });

  describe('Mage', () => {
    let mage;
    beforeEach(() => {
      mage = new Mage('Гэндальф', 0);
      mage.magic = 100;
    });

    test('Mage', () => {
      expect(mage).toBeInstanceOf(Player);
      expect(mage.description).toBe('Маг');
      expect(mage.life).toBe(70);
      expect(mage.magic).toBe(100);
      expect(mage.magic).toBe(100);
      expect(mage.attack).toBe(5);
      expect(mage.agility).toBe(8);
      expect(mage.weapon).toBeInstanceOf(Staff);
    });

    describe('takeDamage()', () => {
      let superTakeDamageSpy;

      beforeEach(() => {
        superTakeDamageSpy = jest.spyOn(Player.prototype, 'takeDamage');
      });

      afterEach(() => {
        superTakeDamageSpy.mockRestore();
      });

      test('damage if magic is high', () => {
        mage.magic = 60;
        mage.takeDamage(20);
        expect(mage.magic).toBe(48);
      });

      test('reduce damage by half', () => {
        mage.magic = 40;
        mage.takeDamage(20);
        expect(mage.magic).toBe(40); 
      });

      test('reduce damage', () => {
        mage.magic = 10;
        mage.takeDamage(20);
        expect(mage.magic).toBe(10); 
      });

      test('damage if magic = 0', () => {
        mage.magic = 0; 
        mage.takeDamage(20);
        expect(mage.magic).toBe(0);
      });
    });
  });

  describe('Dwarf', () => {
    let dwarf;
    beforeEach(() => {
      dwarf = new Dwarf('Гимли', 0);
      dwarf.getLuck = jest.fn(() => 0.7); 
    });

    test('Dwarf', () => {
      expect(dwarf).toBeInstanceOf(Warrior);
      expect(dwarf.description).toBe('Гном');
      expect(dwarf.life).toBe(130);
      expect(dwarf.attack).toBe(15);
      expect(dwarf.luck).toBe(20);
      expect(dwarf.weapon).toBeInstanceOf(Axe);
    });

    describe('takeDamage()', () => {
      let superTakeDamageSpy;

      beforeEach(() => {
        superTakeDamageSpy = jest.spyOn(Player.prototype, 'takeDamage');
      });

      afterEach(() => {
        superTakeDamageSpy.mockRestore();
      });

      test('6th hit', () => {
        dwarf.attack_count = 0; 
        dwarf.takeDamage(10);
        expect(dwarf.attack_count).toBe(1);
      });

      test('6th hit if luck > 0.5', () => {
        dwarf.attack_count = 5;
        dwarf.takeDamage(10);
        expect(dwarf.attack_count).toBe(6);
      });

      test('6th hit if luck <= 0.5', () => {
        dwarf.attack_count = 5;
        dwarf.getLuck = jest.fn(() => 0.4); 
        dwarf.takeDamage(10);
        expect(dwarf.attack_count).toBe(6);
      });

      test('12th hit', () => {
        dwarf.attack_count = 11;
        dwarf.takeDamage(20);
        expect(dwarf.attack_count).toBe(12);
      });
    });
  });

  describe('Crossbowman', () => {
    let crossbowsman;
    beforeEach(() => {
      crossbowsman = new Crossbowman('Арбалетчик_X', 0);
      crossbowsman.weapon.getDamage = jest.fn(() => 15); 
    });

    test('Crossbowman', () => {
      expect(crossbowsman).toBeInstanceOf(Archer);
      expect(crossbowsman.description).toBe('Арбалетчик');
      expect(crossbowsman.life).toBe(85);
      expect(crossbowsman.attack).toBe(8);
      expect(crossbowsman.agility).toBe(20);
      expect(crossbowsman.luck).toBe(15);
      expect(crossbowsman.weapon).toBeInstanceOf(LongBow);
    });

    test('getDamage() Archer', () => {
      crossbowsman.getLuck = jest.fn(() => 0.6);
      crossbowsman.weapon.range = 4;
      expect(crossbowsman.getDamage(2)).toBe(6); 
    });
  });

  describe('Demiurge', () => {
    let demourge;
    beforeEach(() => {
      demourge = new Demiurge('Саурон', 0);
      demourge.getLuck = jest.fn(() => 0.8); 
      demourge.weapon.getDamage = jest.fn(() => 20); 
      demourge.magic = 120;
    });

    test('Demiurge', () => {
      expect(demourge).toBeInstanceOf(Mage);
      expect(demourge.description).toBe('Демиург');
      expect(demourge.life).toBe(80);
      expect(demourge.magic).toBe(120);
      expect(demourge.attack).toBe(6);
      expect(demourge.luck).toBe(12);
      expect(demourge.weapon).toBeInstanceOf(StormStaff);
    });

    describe('getDamage()', () => {
      let superGetDamageSpy;

      beforeEach(() => {
        superGetDamageSpy = jest.spyOn(Mage.prototype, 'getDamage');
      });

      afterEach(() => {
        superGetDamageSpy.mockRestore();
      });

      test('1.5x damage bonus if magic > 0 and luck > 0.6', () => {
        demourge.magic = 50; 
        demourge.getLuck = jest.fn(() => 0.7);
        superGetDamageSpy.mockReturnValue(18);
        expect(demourge.getDamage(1)).toBe(27);
      });

      test('damage if magic = 0', () => {
        demourge.magic = 0;
        demourge.getLuck = jest.fn(() => 0.7);
        superGetDamageSpy.mockReturnValue(18);
        expect(demourge.getDamage(1)).toBe(18);
      });

      test('damage if luck <= 0.6', () => {
        demourge.magic = 50;
        demourge.getLuck = jest.fn(() => 0.5);
        superGetDamageSpy.mockReturnValue(13);
        expect(demourge.getDamage(1)).toBe(13);
      });

      test('distance > weapon.range', () => {
        demourge.weapon.range = 1;
        expect(demourge.getDamage(2)).toBe(0);
      });
    });
  });
});

