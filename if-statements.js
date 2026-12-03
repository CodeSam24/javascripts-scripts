// const
// if (temperature > 90){
//     console.log("Bring water!");
// }

// function checkSpeed(speed) {
//   if (speed > 65) {
//     console.log(`${speed} mph: slow down!`);
//   }
//   console.log(`checked ${speed} mph.`);
// }
// checkSpeed(80);
// checkSpeed(50);

const playerName = "Ava";
let coins = 40;
const swordPrice = 30;
const shieldPrice = 25;
const secretCode = "SAVE10";
const typedCode = "save10"

console.log(`=== Ava's Shop Trip ===`)
if (coins >= swordPrice){
    console.log(`Bought a sword! Coins left: ${coins - swordPrice}`)
}
coins = 10;
if (coins < shieldPrice){
   console.log(`Not enough for a shield. Need ${shieldPrice - coins} more coins.`) 
}
if (secretCode === typedCode) {
   coins += 10
   console.log(`Code Worked!`)
}
console.log(`Done shopping. coins: 10`)
