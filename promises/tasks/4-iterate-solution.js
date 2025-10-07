"use strict";

// Task: change `iterate` contract from chainable callbacks
// to Promise (chainable or you can call it with await syntax)

const iterate = (items) => {
  let index = 0;
  return {
    next: () =>
      new Promise((resolve, reject) => {
        if (index < items.length) {
          resolve(items[index++]);
        }
      }),
  };
};

const electronics = [
  { name: "Laptop", price: 1500 },
  { name: "Keyboard", price: 100 },
  { name: "HDMI cable", price: 10 },
];

// Use await syntax to get items
const main = async () => {
  const items = iterate(electronics);
  const item1 = await items.next();
  console.log(item1);
  const item2 = await items.next();
  console.log(item2);
  const item3 = await items.next();
  console.log(item3);
};

main();

//with promise syntax mine
/*
const it = iterate(electronics);
it.next()
  .then((item) => {
    console.log(item);
    return it.next();
  })
  .then((item) => {
    console.log(item);
    return it.next();
  })
  .then((item) => {
    console.log(item);
    return it.next();
  })
  .then((item) => {
    console.log(item);
    return it.next();
  });
*/
