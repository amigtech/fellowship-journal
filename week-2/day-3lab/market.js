// A program to store and manage market data for a trading application
const prices = [ 1200, 850, 2500, 400, 1800, 650, 3200, 950 ];

// Function to calculate the how many prices are in the array
function countPrices() {
    return prices.length;
}
console.log(`Total number of prices: ${countPrices()}`);


// Function to print the cheapest price in the array using the arrow function syntax and filter method

const cheapestPrice = prices.filter(price => price === Math.min(...prices))[0];

console.log(`Cheapest price: ${cheapestPrice}`);



// Function to print the most expensive price in the array using the arrow function syntax and filter method

const mostExpensivePrice = prices.filter(price => price === Math.max(...prices))[0];

console.log(`Most expensive price: ${mostExpensivePrice}`);

// Function to print the total sum of all prices in the array using the arrow function syntax and reduce method

const totalSum = prices.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

console.log(`Total sum of all prices: ${totalSum}`);

// Function to print the average price in the array using the arrow function syntax and reduce method

const averagePrice = totalSum / countPrices();

console.log(`Average price: ${averagePrice}`);

// Funtion to print the prices that fit a 1000 budget using the arrow function syntax and filter method

const budgetPrices = prices.filter(price => price <= 1000);

console.log(`Prices within a 1000 budget: ${budgetPrices}`);

// Function to print the first price above 2000 in the array using the arrow function syntax and find method

const firstPriceAbove2000 = prices.find(price => price > 2000);

console.log(`First price above 2000: ${firstPriceAbove2000}`);

// Function to print a new list with a 10% discount on every price using map method 

const discount10percent = prices.map((price)=> price * 0.1 );

console.log(`The new list of prices with 10%  discount: ${discount10percent}`);


