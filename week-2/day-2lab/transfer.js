// function to calculate transfer fee based on amount
function transferFee(amount) {
   if (amount <= 5000) {
      return 10;
   } else if (amount <= 50000) {
      return 25;
   } else {
      return 50;
   }
}
// function to calculate total debit including transfer fee
function totalDebit(amount) {
   return amount + transferFee(amount);
}

console.log(`Transfer fee for $3000: ${transferFee(3000)}`); // Example usage
console.log(`Transfer fee for $25000: ${transferFee(25000)}`); // Example usage


console.log(`Total debit for $3000: ${totalDebit(3000)}`); // Example usage
console.log(`Total debit for $25000: ${totalDebit(25000)}`); // Example usage