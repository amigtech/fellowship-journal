// Aprogram to find the lowest,highest,average and how many passed

const scores = [10, 30, 20, 15, 19, 40, 35, 25, 16, 5];

// 1. Highest score
const highestScore = Math.max(...scores);

// 2. Lowest score
const lowestScore = Math.min(...scores);

// 3. Average score
const averageScore = scores.reduce((total, score) => total + score, 0) / scores.length;

// 4. How many passed - pass mark is 20
const passed = scores.filter(score => score >= 20).length;

console.log("Highest score: " + highestScore);
console.log("Lowest score: " + lowestScore);
console.log("Average score: " + averageScore);
console.log("Number of students who passed: " + passed);