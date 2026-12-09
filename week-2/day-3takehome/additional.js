// Array Methods Examples
const scores = [10, 30, 20, 15, 19, 40, 35, 25, 16, 5];

// 1. map - creates a new array by changing every item
const doubled = scores.map(score => score * 2);
console.log("map - doubled: " + doubled);

// 2. filter - creates a new array with only items that pass the condition
const passed = scores.filter(score => score >= 20);
console.log("filter - passed: " + passed);

// 3. find - returns the first item that matches the condition
const firstPass = scores.find(score => score >= 20);
console.log("find - first pass: " + firstPass);

// 4. reduce - combines all items into one single value
const total = scores.reduce((sum, score) => sum + score, 0);
console.log("reduce - total: " + total);

// 5. push - adds an item to the end (this is the "add" method)
let numbers1 = [10, 30, 20];
numbers1.push(50);
console.log("push - added 50 to end: " + numbers1);

// 6. pop - removes the last item
numbers1.pop();
console.log("pop - removed last item: " + numbers1);

// 7. shift - removes the first item
let numbers2 = [10, 30, 20];
numbers2.shift();
console.log("shift - removed first item: " + numbers2);

// 8. unshift - adds an item to the start
numbers2.unshift(10);
console.log("unshift - added 10 to start: " + numbers2);

// 9. slice - copies a part of the array, does not change original
const firstThree = scores.slice(0, 3);
console.log("slice - first three: " + firstThree);

// 10. splice - removes / replaces items in the middle
let numbers3 = [10, 30, 20, 15];
numbers3.splice(1, 1, 100); // at index 1, remove 1 item, add 100
console.log("splice - replaced 30 with 100: " + numbers3);

// 11. includes - checks if a value exists, returns true or false
console.log("includes - does it have 40? " + scores.includes(40));

// 12. indexOf - finds the position (index) of a value
console.log("indexOf - position of 40: " + scores.indexOf(40));

// 13. sort - arranges the array in order
const sorted = [...scores].sort((a, b) => a - b);
console.log("sort - smallest to biggest: " + sorted);

// 14. reverse - flips the array
const reversed = [...scores].reverse();
console.log("reverse - flipped: " + reversed);

// 15. forEach - runs code for each item, does not return a new array
console.log("forEach - print each score:");
scores.forEach(score => console.log("Score: " + score));

// 16. join - turns the array into a string
console.log("join - as string: " + scores.join(", "));

// 17. concat - joins two arrays together
const moreScores = [45, 50];
const allScores = scores.concat(moreScores);
console.log("concat - joined arrays: " + allScores);

// 18. Math.max and Math.min - find highest and lowest
console.log("Highest score: " + Math.max(...scores));
console.log("Lowest score: " + Math.min(...scores));