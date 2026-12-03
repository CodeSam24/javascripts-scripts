// const tempertature = 95;
// if (tempertature > 90){
//     console.log("Bring Water");
// } else if (tempertature < 50) {
//     console.log("Grab a jacket");
// }
// console.log("Have a good day.");

// const light = "yellow";

// if (light === "green"){
//     console.log("Go!");
// }
// else if (light === "yellow "){
//     console.log("Slow down.");
// }
// else if (light === "red"){
//     console.log("Stop.");
// }

const customer = "Jordan";
const size = "medium";
const toppings = 3;
const toppingPrice = 2;
const tip = 5;
let money = 20;

// Pizza Order 

function priceFor(pizzaSize) {
  if (pizzaSize === "small") {
    return 8;
  } else if (pizzaSize === "medium") {
    return 12;
  } else if (pizzaSize === "large") {
    return 15;
  } else {
    console.error(`Unknown size: ${pizzaSize}`);
    return 0;
  }
}


const customerName = "Jordan";
const size = "medium";
const toppings = 3;
const toppingPrice = 2; // $2 per topping ($12 + $6 = $18)
const budget = 20;


const pizzaPrice = priceFor(size);
const total = pizzaPrice + (toppings * toppingPrice);
const moneyLeft = budget - total;

console.log(`=== ${customerName}'s Pizza Order ===`);
console.log(`${size} pizza: $${pizzaPrice}`);
console.log(`Total with ${toppings} toppings: $${total}`);
console.log("Ordered! No tip this time.");
console.log(`Money left: $${moneyLeft}`);
