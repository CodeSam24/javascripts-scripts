// // // function sayHello () {
// // //     console.log("Hey!");
// // // }

// // // sayHello(); sayHello(); sayHello();

// // let name = "Grace";

// // function greet(name){
// //     console.log(`Hi, ${name}`);
// // };

// // greet("Aileen");

// // function double(num){
// //     return num * 2
// // }

// // const answer = double(5);
// // console.log(answer);

// // function addTax(price){
// //     return price + 2;
// // }

// // console.log(double(21) + 1);
// // console.log(`Total: $${addTax(10)}`);

// // function triple(n) {return n*3; }
// // console.log(triple(4));

// // Slice Shop 
// const pizzaPrice = 12;

// function printDivider(){
//     console.log("--------------------")
// }

// //  CustomerName = Ava;

// function welcome(customerName){
//     console.log(`Wecome to Slice Shop, ${customerName}`);
// }

// welcome("Ava");


//  function pizzaCost(pizzas){
//     return console.log(`${pizzas} pizzas: $${pizzas * pizzaPrice}`)}

//  printDivider();
//  pizzaCost(2);
//  pizzaCost(5);
//  printDivider();
//  welcome("Leo")
//  printDivider();
//  pizzaCost(3);
//  printDivider();


function calculateTotal(num1, num2, operator) {
    if(operator === "+") {
        return num1 + num2;
    } else if (operator === "-"){
        return num1 - num2;
    } else if (operator === "*"){
        return num1 * num2;
    } else if (operator === "/"){
        return num1 / num2;
    } else if (operator === "**"){
        return num1 ** num2;
    }
}

// let sub = calculateTotal(498798798, 2, "+");
// let next = calculateTotal(sub, 39841309481093, "-");
// let total = calculateTotal(next, 4567890, "**");

// console.log(sub);
// console.log(next);
// console.log(total);

function generateGreeting(firstName, lastName){
    console.log(`Hello, ${firstName}  ${lastName}  welcome to javascript`);
}

generateGreeting("Declan", "Hopkins")