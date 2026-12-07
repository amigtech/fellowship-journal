const costperBag = 92000;
const percentagediscount = 10;
const additionalvalueaddedtaxtothediscountedprice = 7.5;
console.log (`The discount amount is: #${costperBag * percentagediscount / 100}`);
console.log (`The price after discount is: #${costperBag - (costperBag * percentagediscount / 100)}`);
console.log (`The VAT amount is: #${(costperBag - (costperBag * percentagediscount / 100)) * additionalvalueaddedtaxtothediscountedprice / 100}`);
console.log (`The final price after discount and VAT is: #${(costperBag - (costperBag * percentagediscount / 100)) + ((costperBag - (costperBag * percentagediscount / 100)) * additionalvalueaddedtaxtothediscountedprice / 100)}`);