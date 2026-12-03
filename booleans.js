// console.log(typeof true);
// console.log(typeof "true");
// console.log(True);

// console.log(5 + 3 > 7);
// console.log(2 * 6 === 12);
// console.log(10 - 4 < 2 *3);
// console.log(10 - 4 <= 2 * 3);
// console.log(5 =< 3)
// console.log(True);
// console.log(5 = 5);

// const age = 16;
// const isAdult = age >= 18;
// console.log(isAdult);

// const score = 85;
// const passing = 70;

// console.log(score >= passing);
// console.log(score === 100);
// console.log(score !== 0);
// console.log(score - 20 < passing);

// let coins = 20;
// const price = 25; 
// let canBuy = coins >= price;
// console.log(canBuy);
// coins = coins + 10;
// console.log(canBuy);
// canBuy = coins >= price;
// console.log(canBuy);

// let age = 16;
// console.log("Can buy: " + canBuy);
// console.log(`Can buy: ${canBuy}`);
// console.log("Adult: " + age >= 18);

// Ride Check 

const riderName = "Ava";
const riderHeight = 52;
const minHeight = 48;
const riderAge = 13;
const minAge = 14;
const rideCost = 5;
let tickets = 6;

const isTallEnough = riderHeight > minHeight;
const needsAdult = riderAge < minAge;
let hasTickets = tickets > rideCost;

console.log(`=== Ride Check: ${riderName} ===`);
console.log(`Tall enough: ${isTallEnough}`);
console.log(`Needs an adult: ${needsAdult}`);
console.log(`Has enough tickets: ${hasTickets}`);
tickets -= rideCost;
console.log(`Rode the coaster! Tickets left: ${tickets}`);
hasTickets = tickets > rideCost;
console.log(`Has enough tickets: ${hasTickets}`);