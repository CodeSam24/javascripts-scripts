const paycheck = 250;
const phoneBill = 40;
const gameCost = 55; 
let balance = 50; 

console.log(`=== My Bank Account ===`); 
console.log(`Start: $${balance}`); 
balance *= 2; 
console.log(`Birthday money doubled it: $${balance}`); 
balance += paycheck; 
console.log(`Paycheck: $${balance}`); 
balance -= phoneBill; 
console.log(`Phone bill: $${balance}`); 
balance -= gameCost * 2; 
console.log(`Bought 2 games: $${balance}`); 
balance /= 2; 
console.log(`Half to savings: $${balance}`);
