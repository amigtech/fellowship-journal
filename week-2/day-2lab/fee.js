// Function to calculate transfer fee based on the amount using arrow function syntax
const transferFee = (amount) => {
   if (amount <= 5000) {
      return 10;
   } else if (amount <= 50000) {
      return 25;
   } else {
      return 50;
   }
};
// Function to print isRushHour based on the hour of the day using arrow function syntax
const isRushHour = (hour) => {
   if (hour >= 8 && hour <= 10) {
      return true;
   }
   return false;
};

console.log(`Transfer fee for $30000: ${transferFee(30000)}`); // Example usage
console.log(`Is rush hour at 9 AM: ${isRushHour(9)}`); // Example usage