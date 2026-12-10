// Project Based: One record as an object, then a list of three of them

//  ONE record as an object
// One student record - one thing with many details
const student1 = {
  name: "Abdul",
  className: "Level 400",
  score: 100
};

console.log("One student:");
console.log(student1);
console.log("Name: " + student1.name);
console.log("Score: " + student1.score);

// A List of three of them
// Same kind of object, three times, inside an array
const students = [
  { name: "Abdul", className: "Level 400", score: 100 },
  { name: "Saleh", className: "Level 400", score: 90 },
  { name: "Haidar", className: "Level 400", score: 80 }
];

console.log("\nList of three students:");
console.log(students);
console.log("How many: " + students.length);
console.log("First student's name: " + students[0].name);
console.log("Second student's score: " + students[1].score);