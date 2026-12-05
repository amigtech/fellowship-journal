const costperRide = 200;
const numberofridesperday = 2;
const numberofdaysperweek = 5;
const numberofweekspermonth = 4;
const totalcostperday = costperRide * numberofridesperday;
const totalcostperweek = costperRide * numberofridesperday * numberofdaysperweek;
const totalcostpermonth = totalcostperweek * numberofweekspermonth;
console.log(`Total cost of the ride per week: #${totalcostperweek}`);
console.log(`Total cost of the ride per month: #${totalcostpermonth}`);