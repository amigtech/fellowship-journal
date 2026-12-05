const distance = 15;
const isStudent = false;
const hour = 12;

let fare;

if (distance < 10) {
  fare = 500;
} else {
  fare = 800;
}

if (isStudent) {
  fare = fare * 0.8;
}

if ((hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 19)) {
  fare = fare + 100;
}

console.log(`Fare: ₦${fare}`);