"use strict";

// Task: implement a cancelable promise by passing `timeout: number`
// as an option to the promisified function (last argument,
// replacing the callback).

const promisify =
  (fn) =>
  (...args) => {
    const promise = new Promise((resolve, reject) => {
      let pending = true;
      let timer = null;
      const options = args.at(-1);
      if (options.timeout) {
        const { timeout } = args.pop();
        timer = setTimeout(() => {
          if (!pending) return;
          pending = false;
          timer = null;
          reject(new Error("Operation timed out"));
        }, timeout);
      }

      const callback = (err, data) => {
        if (!pending) return;
        if (timer) clearTimeout(timer);
        if (err) reject(err);
        else resolve(data);
      };

      fn(...args, callback);
    });
    return promise;
  };

// Usage

const fs = require("node:fs");
const read = promisify(fs.readFile);

const main = async () => {
  const fileName = "1-promisify.js";
  const data = await read(fileName, "utf8", { timeout: 5000 });
  console.log(`File "${fileName}" size: ${data.length}`);
};

main();
