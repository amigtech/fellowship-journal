const startingBalance = 4000;
const ratePerMinute = 25;
const callDuration = 28;
const totalSpent = ratePerMinute * callDuration;
const balanceLeft = startingBalance - totalSpent;

console.log(`I loaded ₦${startingBalance} airtime.`);
console.log(`I called for ${callDuration} minutes at ₦${ratePerMinute} per minute and spent ₦${totalSpent}.`);
console.log(`My remaining airtime is ₦${balanceLeft}.`);