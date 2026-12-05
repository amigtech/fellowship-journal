const sharedAmount = 7500;
const numberOfPeopleforSharing = 4;
const amountPerPerson = sharedAmount / numberOfPeopleforSharing;
const totalSachet = 50;
const numberofpeopletoShareSachet = 6;
const sachetleft = totalSachet % numberofpeopletoShareSachet;
console.log(`Each person should pay: #${amountPerPerson}`);
console.log(`Sachets left: #${sachetleft}`);