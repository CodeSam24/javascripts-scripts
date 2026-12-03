const cookiesPrice = 2;
const cookiesSold = 24;
const browniePrice = 3;
const browniesSold = 15;
const supplyCost = 30;
const cookieSales = cookiesPrice * cookiesSold
const brownieSales = browniePrice * browniesSold
const TotalSales = cookieSales + brownieSales
const Profit = TotalSales - supplyCost

console.log("=== Bake Sale ===")
console.log("Cookies: $" + cookieSales)
console.log("Brownies: $" + brownieSales)
console.log("Total Sales: $" + TotalSales) 
console.log("Profit: $" + Profit)

