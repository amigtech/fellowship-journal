// A program that manages student data
const students = [

{name:"Abdul", className:"level 400", score:100},
{name:"Saleh", className:"level 400", score:90},
{name:"Lawal", className:"level 400", score:80},
{name:"Muhammad", className:"level 400", score:70},
{name:"Saminu", className:"level 400", score:60},

];
// Total number of student
const total = students.length;
console.log(`Total number of student:${total}`);

// Adding another student
function addStudent(list: any[],student: { name: string; className: string; score: number; }){
   list.push(student);
   return list;

}

// Adding the sixth student:
addStudent(students, { name: "Hussaini", className: "level 400", score: 50 });

console.log(students);
console.log("")
console.log("How many now: " + students.length);
console.log("")
// Using findByName to find a matching student.
function findByName(list: any[], name: string) {
  return list.find((student: { name: any; }) => student.name === name);
}

// Find a matching student
console.log(findByName(students,"Abdul"));
console.log("")
//Finding someone who is not in the list
console.log(findByName(students,"Ali")); // undefined



//classAverage(list) that returns the average score.
function classAverage(list: any[]) {
  const total = list.reduce((sum: any, student: { score: any; }) => sum + student.score, 0);
  return total / list.length;
}

console.log("\nClass average: " + classAverage(students));

//Turn  To JSON and back
const jsonText = JSON.stringify(students);
console.log("")
console.log("JSON text: " + jsonText);
const backToList = JSON.parse(jsonText);
console.log("")
console.log("First student's name: " + backToList[0].name);