// fare.js - Danfo fare program

// INPUT: distance in km and hour of the day (0 to 23)
let distance = 8;
let hour = 8;

// This will store the final fare
let fare;

// RULE 1: Check distance to get base fare
// Under 5km = N300
if (distance < 5) {
  fare = 300;
}
// RULE 2: 5km to 10km = N500
// We use <= 10 because 5 is included here
else if (distance <= 10) {
  fare = 500;
}
// RULE 3: Over 10km = N800
// If it is not under 5 and not 5-10, it must be over 10
else {
  fare = 800;
}

// RULE 4: Rush hour check using logic gates
// && means AND, || means OR
// Rush hour is (7 to 9) OR (16 to 19)
if ((hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 19)) {
  // If it is rush hour, add N200 to the fare
  fare = fare + 200;
}

// OUTPUT: Show the result to the user
console.log("Distance: " + distance + "km");
console.log("Hour: " + hour);
console.log("Your fare is: N" + fare);