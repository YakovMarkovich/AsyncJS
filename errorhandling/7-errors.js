"use strict";

const fs = require("node:fs");
const { readFile } = fs.promises;

const main = async () => {
  try {
    const file1 = await readFile("5-cluster.js");
    const file2 = await readFile("6-pass").catch((err) => {
      console.log("Promise...catch");
      console.error(err);
      return readFile("6-pass-through.js");
    });
    const file3 = await readFile("8-multiple.js");
    console.dir([file1.length, file2.length, file3.length]);
  } catch (err) {
    console.log("try...catch");
    console.error(err);
  }
};

main();
