// A program to store and manage market data for a trading application
const prices = [100, 4000, 3200, 5100, 2500, 10000, 800, 500 ];

const cheapestPrice = prices.filter( price=> price === Math.min(...prices))[0];

console.log(`The cheapestamount is : ${cheapestPrice}`);

// Function to print the most expensive price in the array using the arrow function syntax and filter method

const mostExpensivePrice = prices.filter(price => price === Math.max(...prices))[0];

console.log(`Most expensive price: ${mostExpensivePrice}`);

// Function to print the total sum of all prices in the array using the arrow function syntax and reduce method

const totalSum = prices.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

console.log(`Total sum of all prices: ${totalSum}`);

// Function to calculate the how many prices are in the array
function countPrices() {
    return prices.length;
}
console.log(`Total number of prices: ${countPrices()}`);


// Function to print the average price in the array using the arrow function syntax and reduce method

const averagePrice = totalSum / countPrices();

console.log(`Average price: ${averagePrice}`);

