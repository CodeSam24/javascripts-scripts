const bossStart = 500;
const swordDamage = 40;
const fireDamage = 75;
const potionHeal = 50;
let bossHealth = bossStart;
let playerHealth = 100
let bossAttack = 30;

console.log(`=== Boss Battle ===`)
console.log(`Start | Boss: ${bossHealth} | You: ${playerHealth}`);
console.log(`Turn 1 | Boss: ${bossHealth -= (swordDamage + fireDamage)} | You ${playerHealth}`);
console.log(`Turn 2 | Boss: ${bossHealth} | You ${playerHealth -= bossAttack}`);
console.log(`Turn 3 | Boss: ${bossHealth -= (fireDamage + fireDamage + fireDamage + fireDamage)} | You ${playerHealth -= 10}`);
console.log(`Total damage dealt: ${ (swordDamage + fireDamage + fireDamage + fireDamage + fireDamage + fireDamage) + 5} `);