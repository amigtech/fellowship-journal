import { wait } from "./wait.js";

async function transfer(amount) {
  console.log(`Sending ₦${amount}...`);

  await wait(2000);

  if (amount > 100000) {
    throw new Error("Daily transfer limit exceeded");
  }

  console.log("Transfer complete");
}

async function main() {
  try {
    await transfer(150000);
  } catch (error) {
    console.log("Transfer failed:", error.message);
  }
}

main();