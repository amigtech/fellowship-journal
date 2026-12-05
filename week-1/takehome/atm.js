const isPinCorrect = true;
const balance = 8000;
const amount = 10000;

if (!isPinCorrect) {
  console.log(`Wrong PIN`);
} else if (amount % 1000 !== 0) {
  console.log(`Amount must be a multiple of ₦1,000`);
} else if (amount > 20000) {
  console.log(`Daily limit is ₦20,000`);
} else if (amount > balance) {
  console.log(`Insufficient funds`);
} else {
  console.log(`Take your cash`);
}