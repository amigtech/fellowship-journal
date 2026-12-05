const orderAmount = 5000;
const distanceInKm = 10;
if (orderAmount >= 20000  || distanceInKm < 3) {
    console.log("Delivery is free");
}else {
    console.log("Delivery cost is #1,500");
}