import { Archer } from './Archer.js';
import { Warrior } from './Warrior.js';
import { Dwart } from './Dwart.js';
import { Crossbowsman } from './Crossbowsman.js';
import { Mage } from './Mage.js';
import { Demourge } from './Demourge.js';
import { Player } from './Player.js';


export function play(playersArray) {
  const output = document.getElementById('game-output');
  let logHtml = '<h2>Начало!</h2>';

  let players = playersArray.map(p => ({ ...p }));

  if (!Array.isArray(players) || players.some(p => !(p instanceof Player))) {
    logHtml += `<p style="color: red;">Ошибка: В функцию play передан некорректный список игроков.</p>`;
    output.innerHTML = logHtml;
    console.error("Ошибка: В функцию play передан некорректный список игроков.");
    return;
  }

  let round = 1;
  const maxRounds = 100;

  while (players.filter(p => !p.isDead()).length > 1 && round <= maxRrounds) {
    logHtml += `<h3>Раунд ${round}</h3>`;
    players.forEach(player => {
      if (!player.isDead()) {
        const initialLogLength = player.log.length;
        player.turn(players);
        for (let i = initialLogLength; i < player.log.length; i++) {
            logHtml += `<p>${player.log[i]}</p>`;
        }
      }
    });

    players = players.filter(p => !p.isDead());
    round++;
  }

  let winner = null;
  if (players.length === 1) {
    winner = players[0];
    logHtml += `<h2>Победитель: ${winner.name} (${winner.className})!</h2>`;
  } else if (players.length === 0) {
    logHtml += `<h2>Все игроки мертвы</h2>`;
  } else {
    logHtml += `<h2>Битва закончилась после ${maxRounds} раундов. Осталось ${players.length} живых игроков.</h2>`;
    players.forEach(p => {
        logHtml += `<p>${p.name} (${p.className}) - Здоровье: ${p.life}, Мана: ${p.magic}</p>`;
    });
  }

  output.innerHTML = logHtml;
  console.log("Игра завершена.");
  return winner;
}
