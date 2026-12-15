async function slowSum(a, b) {
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  return a + b;
}

async function main() {
  console.log(await slowSum(2, 3));
  console.log(await slowSum(4, 5));
  console.log(await slowSum(10, 20));
}

main();