// Function to convert naira to kobo
function nairaToKobo(naira) {
    return naira * 100;
}
// Function to confirm whether a man with an age is an adult or not
function isAdult(age) {
      if (age >= 18) {
          return true;
      } else {
          return false;
      }        
}
// Function to calculate the larger of two numbers
function largerOf(a, b) {
    if (a > b) {
        return a + " is larger";
    } else {
        return b + " is larger";
    }
}
// Function to calculate payment per day
function payPerDay(totalPay, daysWorked) {
   let payperday = totalPay / daysWorked;
   return payperday;
}

// Function to calculate the area of a rectangle
function areaOfRectangle(length, width) {
    let area = length * width;
    return area;
}
// Function to calculate the area of a triangle
function areaOfTriangle(base, height) {
    let area = 0.5 * base * height;
    return area;
}
// Function to calculate the area of a circle
function areaOfCircle(radius) {
    let area = Math.PI * radius * radius;
    return area;
}
// Function to calculate the area of a square
function areaOfSquare(side) {
    let area = side * side;
    return area;
}
// Function to calculate the area of a trapezoid
function areaOfTrapezoid(base1, base2, height) {
    let area = 0.5 * (base1 + base2) * height;
    return area;
}
// Function to calculate the area of a parallelogram
function areaOfParallelogram(base, height) {
    let area = base * height;
    return area;
}

console.log(`The naira to kobo conversion of 100 naira is ${nairaToKobo(100)} kobo.`);

console.log(`Is the person with an age of 20 an adult? ${isAdult(20)}`);

console.log(`The larger of 10 and 20 is ${largerOf(10, 20)}`);

console.log(`The payment per day is $${payPerDay(1000, 5)}`); 

console.log(`The area of the rectangle is ${areaOfRectangle(5, 10)}m²`);

console.log(`The area of the triangle is ${areaOfTriangle(5, 10)}m²`);

console.log(`The area of the circle is ${areaOfCircle(5)}m²`);

console.log(`The area of the square is ${areaOfSquare(5)}m²`);

console.log(`The area of the trapezoid is ${areaOfTrapezoid(5, 10, 5)}m²`);

console.log(`The area of the parallelogram is ${areaOfParallelogram(5, 10)}m²`);
