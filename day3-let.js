// let score = 0 + 10;
// console.log(score);
// // score = 10;
// let mood = "happy";
// console.log(mood);
// mood = "hungry";
// console.log(mood);
// console.log("I feel " + mood);
// score = score + 10
// console.log(score);
let points = 20; 
let shout = "go";
console.log("points");
console.log("shout");
let bonus = 5;
bonus + 10;
console.log(bonus);

const shirtPrice = 15;
const hatPrice = 10;
let cartTotal = 0;
let receipt = "Items:";

cartTotal = cartTotal + shirtPrice;
receipt = receipt + " shirt";
cartTotal = cartTotal + 2 * hatPrice;
receipt = receipt + ", 2 hats"; 

console.log("Cart: $" + cartTotal);
console.log(receipt);

//Adventure 
const playerName = "Ava";
const coinPoints = 10;
const bossPoints = 50;
let gameScore = 0;
let gameLives = 3;

console.log("=== " + playerName + " 's + Adventure ===");
console.log("start | score: " + gameScore + " | lives:" + gameLives);
gameScore = coinPoints * 3;
console.log("Grabbed 3 coins | score: " + gameScore + " | lives:" + gameLives);
gameLives -= 1;
console.log("Hit by a slime | score: " + gameScore + " | lives:" + gameLives);
gameScore += bossPoints; 
console.log("Beat the boss | score: " + gameScore + " | lives:" + gameLives);
gameScore *= 2
console.log("Double bonus! | score: " + gameScore + " | lives:" + gameLives);