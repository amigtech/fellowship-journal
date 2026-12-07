const airtimeloaded=2000;
const databundle=500;
const callminutes =20;
const perminutecall = 15;
console.log (`Total cost of the call:# ${callminutes * perminutecall}`);
console.log (`Total airtime left after the call:# ${airtimeloaded - databundle - (callminutes * perminutecall)}`);


