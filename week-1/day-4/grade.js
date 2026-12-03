// grade.js - WAEC grade program

// INPUT: student's score from 0 to 100
let score = 68;

// This will store the grade
let grade;

// We check from highest to lowest, so the first true one wins
// 75 and above = A1
if (score >= 75) {
  grade = "A1";
}
// 70 to 74 = B2
else if (score >= 70) {
  grade = "B2";
}
// 65 to 69 = B3
else if (score >= 65) {
  grade = "B3";
}
// 60 to 64 = C4
else if (score >= 60) {
  grade = "C4";
}
// 55 to 59 = C5
else if (score >= 55) {
  grade = "C5";
}
// 50 to 54 = C6
else if (score >= 50) {
  grade = "C6";
}
// 45 to 49 = D7
else if (score >= 45) {
  grade = "D7";
}
// 40 to 44 = E8
else if (score >= 40) {
  grade = "E8";
}
// Below 40 = F9, this is the last option if all above fail
else {
  grade = "F9";
}

// OUTPUT: Show score and grade
console.log("Score: " + score);
console.log("Your grade is: " + grade);