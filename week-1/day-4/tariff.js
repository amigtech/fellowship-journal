// tariff.js - PHCN tariff program

// INPUT: units used
let units = 250;

// This will store the price per unit
let rate;

// Tariff bands - we check from lowest units to highest
// 0 to 100 units = N50 per unit
if (units <= 100) {
  rate = 50;
}
// 101 to 300 units = N80 per unit
else if (units <= 300) {
  rate = 80;
}
// Above 300 units = N120 per unit
else {
  rate = 120;
}

// OUTPUT: total bill = units * rate
let bill = units * rate;

console.log("Units used: " + units);
console.log("Rate per unit: N" + rate);
console.log("Total bill: N" + bill);