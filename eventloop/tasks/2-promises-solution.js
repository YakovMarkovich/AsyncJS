const { setTimeout } = require("node:timers/promises");

("use strict");

// Task: rewrite this synchronous code to asynchronous
// using `setTimeout` from 'node:timers/promises'

const main = async () => {
  console.log("Wait 3 sec...");
  await setTimeout(3000);
  console.log("Done");
};

main();
