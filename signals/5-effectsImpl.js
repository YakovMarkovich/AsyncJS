"use strict";

const signal = (value) => {
  const effects = new Set(); // permanent subscribers for this signal
  const box = { value };

  const getter = () => {
    if (signal.refs) {
      console.log(">> signal accessed, pushing its effects set into refs");
      signal.refs.push(effects);
    }
    if (typeof box.value !== "function") return box.value;
    return box.value();
  };

  getter.set = (value) => {
    console.log("effect ", effects);
    box.value = value;
    console.log(
      `>> signal updated to ${value}, notifying ${effects.size} effect(s)`
    );
    for (const execute of effects) execute();
  };

  return getter;
};

const computed = (compute) => signal(compute);

const effect = (execute) => {
  const refs = [];
  signal.refs = refs; // start collecting dependencies
  console.log(">> running effect, collecting dependencies...");
  execute();
  console.log(">> effect finished, refs collected:", refs.length);

  // subscribe this effect to all signals it touched
  for (const ref of refs) {
    ref.add(execute);
    console.log("   subscribed effect to a signal");
  }
  console.log("signal after effect finished, refs collected: ", signal);

  signal.refs = null; // stop collecting
  return () => {
    for (const ref of refs) {
      ref.delete(execute);
      console.log("   unsubscribed effect from a signal");
    }
  };
};

// Usage
const count = signal(100);
const double = computed(() => count() * 2);

console.log({ initial: { count: count(), double: double() } });

const dispose = effect(() => {
  console.log({ count: count(), double: double() });
});

const dispose2 = effect(() => {
  console.log({ count: count(), double: double() });
});

count.set(200);
count.set(300);
dispose();
count.set(400);
dispose2();
