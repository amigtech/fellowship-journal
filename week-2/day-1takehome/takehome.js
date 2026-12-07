//Summation from 1 to 1000
console.log("")
let num = 0;
for (let i = 1; i <=100; i++) {
   num = num   + i;
}
console.log(`The Total summation of 1 to 100 is: ${num}`);

//Program to print even Numbers from 1 to 20
console.log();
console.log(`The Even numbers from 1 to 20 are: `);
for (let i = 1; i <= 20; i++) {
   if  (i % 2 === 0) {
      console.log(`${i}`);
}
}

//Program to print numbers from 20 to 1
console.log("")
console.log(`The numbers from 20 to 1 are:`);
for (let i = 20; i >= 1; i--) {
   console.log(i);
}