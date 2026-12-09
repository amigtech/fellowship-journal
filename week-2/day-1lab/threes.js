// A File that counts the number of integers between 1 and 100 that are divisible by 3.
let num = 1;
for (let i = 1; i <= 100; i++) {
   if (i % 3 === 0) {
      num++;
      console.log(`The number ${i} is divisible by 3`);
   }
}
console.log(`There are ${num - 1} numbers between 1 and 100 that are divisible by 3`);