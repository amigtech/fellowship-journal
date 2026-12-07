// Ajo.js A File that calculates the total weekly contribution of members in an Ajo group.
const members = ["Abdul", "Bashir", "Chinedu", "Damilola", "Emeka", "Fatima", "Grace", "Hassan", "Ifeanyi", "Jumoke"];
const  contributionperweekpermember = 5000;
const totalweeklycontribution = members.length * contributionperweekpermember;
let week = 1;
for (let week = 1; week <= members.length ; week++) {
   console.log(`Week ${week}: ${members[week - 1]} Collected`);
}

console.log(`Total Weekly Contribution: #${totalweeklycontribution}`);