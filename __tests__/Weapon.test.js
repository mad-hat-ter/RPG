import { Weapon } from '../src/js/Weapon.js';
import { Arm } from '../src/js/Arm.js';
import { Bow } from '../src/js/Bow.js';
import { Sword } from '../src/js/Sword.js';
import { Knife } from '../src/js/Knife.js';
import { Staff } from '../src/js/Staff.js';
import { LongBow } from '../src/js/LongBow.js';
import { Axe } from '../src/js/Axe.js';
import { StormStaff } from '../src/js/StormStaff.js';

describe('Weapon Class', () => {
  let weapon;

  beforeEach(() => {
    weapon = new Weapon('Тестовое оружие', 100, 1000, 5);
  });

  test('create weapon', () => {
    expect(weapon.name).toBe('Тестовое оружие');
    expect(weapon.attack).toBe(100);
    expect(weapon.durability).toBe(1000);
    expect(weapon.init_durability).toBe(1000);
    expect(weapon.range).toBe(5);
  });



  describe('takeDamage()', () => {
    test('takeDamage()', () => {
      weapon.takeDamage(100);
      expect(weapon.durability).toBe(900);
    });

    test('durability меньше 0', () => {
      weapon.takeDamage(1200);
      expect(weapon.durability).toBe(0);
    });

    test('damage = durability', () => {
      weapon.takeDamage(1000);
      expect(weapon.durability).toBe(0);
    });

    test('durability уже 0', () => {
      weapon.takeDamage(1000); // Set to 0
      weapon.takeDamage(100);
      expect(weapon.durability).toBe(0);
    });
  });

  describe('getDamage()', () => {
    test('durability Б 30%', () => {
      weapon.durability = 301;
      expect(weapon.getDamage()).toBe(100);
    });

    test('0 < durability < 30%', () => {
      weapon.durability = 299;
      expect(weapon.getDamage()).toBe(50);
      weapon.durability = 1;
      expect(weapon.getDamage()).toBe(50);
    });

    test('durability = 0', () => {
      weapon.durability = 0;
      expect(weapon.getDamage()).toBe(0);
    });

    test('durability = 30%', () => {
      weapon.durability = 300;
      expect(weapon.getDamage()).toBe(100);
    });
  });

  describe('isBroken()', () => {
    test('durability > 0', () => {
      expect(weapon.isBroken()).toBe(false);
    });

    test('durability = 0', () => {
      weapon.durability = 0;
      expect(weapon.isBroken()).toBe(true);
    });
  });
});

describe('Weapon', () => {
  test('Arm', () => {
    const arm = new Arm();
    expect(arm.name).toBe('Рука');
    expect(arm.attack).toBe(1);
    expect(arm.durability).toBe(Infinity);
    expect(arm.range).toBe(1);
    expect(arm.isBroken()).toBe(false);
  });

  test('Bow', () => {
    const bow = new Bow();
    expect(bow.name).toBe('Лук');
    expect(bow.attack).toBe(10);
    expect(bow.durability).toBe(200);
    expect(bow.range).toBe(3);
  });

  test('Sword', () => {
    const sword = new Sword();
    expect(sword.name).toBe('Меч');
    expect(sword.attack).toBe(25);
    expect(sword.durability).toBe(500);
    expect(sword.range).toBe(1);
  });

  test('Knife', () => {
    const knife = new Knife();
    expect(knife.name).toBe('Нож');
    expect(knife.attack).toBe(5);
    expect(knife.durability).toBe(300);
    expect(knife.range).toBe(1);
  });

  test('Staff', () => {
    const staff = new Staff();
    expect(staff.name).toBe('Посох');
    expect(staff.attack).toBe(8);
    expect(staff.durability).toBe(300);
    expect(staff.range).toBe(2);
  });

  test('LongBow', () => {
    const longBow = new LongBow();
    expect(longBow).toBeInstanceOf(Bow);
    expect(longBow.name).toBe('Длинный лук');
    expect(longBow.attack).toBe(15);
    expect(longBow.durability).toBe(200); 
    expect(longBow.range).toBe(4);
  });

  test('Axe', () => {
    const axe = new Axe();
    expect(axe).toBeInstanceOf(Sword);
    expect(axe.name).toBe('Секира');
    expect(axe.attack).toBe(27);
    expect(axe.durability).toBe(800);
    expect(axe.range).toBe(1);
  });

  test('StormStaff', () => {
    const stormStaff = new StormStaff();
    expect(stormStaff).toBeInstanceOf(Staff);
    expect(stormStaff.name).toBe('Посох Бури');
    expect(stormStaff.attack).toBe(10);
    expect(stormStaff.durability).toBe(300);
    expect(stormStaff.range).toBe(3);
  });

  test('Arm', () => {
    const arm = new Arm();
    arm.takeDamage(1000000);
    expect(arm.durability).toBe(Infinity);
    expect(arm.isBroken()).toBe(false);
  });

  test('Arm getDamage', () => {
    const arm = new Arm();
    expect(arm.getDamage()).toBe(1);
  });
});
