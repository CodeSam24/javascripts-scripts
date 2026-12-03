// const savedPassword = "tacos";
// console.log(savedPassword === "tacos")
// console.log(savedPassword === "Tacos")
// console.log(savedPassword !== "pizza")
// console.log(savedPassword === "tacos!")

// console.log("10" + 3)
// console.log("10" - 3)
// console.log("5" * 2)
// console.log("cat" * 2)

// console.log("Pizza" === "pizza")

const savedUsername = "ava_codes";
const typedUsername = "Ava_codes";
const savedPin = "4821";
const typedPin = "4821";
const newPassword = "sunshine2";
const minLength = 8;

console.log(`=== Login Checker ===`);
console.log(`Username matches: ${savedUsername === typedUsername} `);
console.log(`PIN matches: ${savedPin === typedPin}`);
console.log(`Password Length: ${newPassword.length}`);
console.log(`Long enough: ${newPassword.length >= minLength}`);
console.log(`Not "password": ${newPassword !== "password"}`);