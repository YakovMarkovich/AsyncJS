"use strict";

// Task: rewrite this synchronous code to asynchronous
// Promise-returning function with `setTimeout`

const sleep = (msec) => {
  return new Promise((resolve) => setTimeout(resolve, msec));
};

// console.log({ start: new Date().toISOString() });
// console.log("Wait 3 sec...");
// sleep(3000).then(() => console.log({ finish: new Date().toISOString() }));

const main = async () => {
  console.log({ start: new Date().toISOString() });
  console.log("Wait 3 sec...");
  await sleep(3000);
  console.log({ finish: new Date().toISOString() });
};

main();
