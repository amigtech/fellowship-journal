const price = 25000;
const vatRate = 0.075;
const vatAmount = price * vatRate;
const totalPrice = price + vatAmount;

console.log(`The price is ₦${price}.`);
console.log(`The VAT at 7.5% is ₦${vatAmount}.`);
console.log(`The total to pay is ₦${totalPrice}.`);