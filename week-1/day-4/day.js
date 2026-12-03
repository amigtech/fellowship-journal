// day.js - Day of the week program using switch

// INPUT: day number, 1 = Monday, 7 = Sunday
let dayNumber = 3;

// This will store the name of the day
let dayName;

// switch checks dayNumber and jumps to the matching case
switch (dayNumber) {
  // If dayNumber is 1, set to Monday
  case 1:
    dayName = "Monday";
    break; // break stops here, so it will not continue to case 2

  // If dayNumber is 2, set to Tuesday
  case 2:
    dayName = "Tuesday";
    break;

  // If dayNumber is 3, set to Wednesday
  case 3:
    dayName = "Wednesday";
    break;

  // If dayNumber is 4, set to Thursday
  case 4:
    dayName = "Thursday";
    break;

  // If dayNumber is 5, set to Friday
  case 5:
    dayName = "Friday";
    break;

  // If dayNumber is 6, set to Saturday
  case 6:
    dayName = "Saturday";
    break;

  // If dayNumber is 7, set to Sunday
  case 7:
    dayName = "Sunday";
    break;

  // If no case matches, e.g. 0 or 8, this runs
  default:
    dayName = "Invalid day number";
    break;
}

// OUTPUT: Show day number and day name
console.log("Day number: " + dayNumber);
console.log("Day is: " + dayName);