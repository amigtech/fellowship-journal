// Wrap: topStudent(list)
const students = [

{name:"Abdul", className:"level 400", score:100},
{name:"Saleh", className:"level 400", score:90},
{name:"Lawal", className:"level 400", score:80},
{name:"Muhammad", className:"level 400", score:70},
{name:"Saminu", className:"level 400", score:60},

];


function topStudent(list) {
  return list.reduce((top, student) => (student.score > top.score ? student : top));
}
console.log("Top student: ", topStudent(students));