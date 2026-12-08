const vatRate = 0.2; // 20% VAT
// Function to add VAT to a given price
function addVAT(price) {
      return price + (price * vatRate);
}
// Function to calculate cost per GB
function costperGB(price, gb) {
   return price / gb;
}
// Function to calculate airtime left after usage
function airtimeleft(balance, minutes , rate) {
   return balance - (minutes * rate);
}

console.log(`Price with VAT: ${addVAT(1000)}`); // Example usage
console.log(`Cost per GB: ${costperGB(1000, 4)}`); // Example usage
console.log(`Airtime left: ${airtimeleft(150, 10, 0.5)}`); // Example usage