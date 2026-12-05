const dataBalanceinMB = 1000;
if (dataBalanceinMB < 100) { 
    console.log("Low data: recharge now");
} else if (dataBalanceinMB <= 999) {
    console.log("You have some data.");
}else {
    console.log("You are loaded.");

}