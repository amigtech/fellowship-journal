const bundleSize = 15;
const bundlePrice = 6000;
const costPerGB = bundlePrice / bundleSize;
const usedGB = 4;
const remainingGB = bundleSize - usedGB;

console.log(`A ${bundleSize}GB bundle costs ₦${bundlePrice}, so 1GB costs ₦${costPerGB}.`);
console.log(`After using ${usedGB}GB, I have ${remainingGB}GB left.`);