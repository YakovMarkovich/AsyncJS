"use strict";

const signal = (value) => {
  const effects = new Set();
  const box = { value };
  const getter = () => {
    if (signal.refs) signal.refs.push(effects);
    if (typeof box.value !== "function") return box.value;
    return box.value();
  };
  getter.set = (value) => {
    box.value = value;
    for (const execute of effects) execute();
  };
  return getter;
};

const computed = (compute) => signal(compute);

const effect = (execute) => {
  //массив ссылок на сигналы на которые подписан колбэк от эффекта
  const refs = [];
  signal.refs = refs;
  // раз выполняем и собираем ссылки к кому этот колбек на эффекте вообще обращался
  execute();
  for (const ref of refs) ref.add(execute); // на выходе для этого сигнала такие колбеки, для другого такие
  signal.refs = null; // чтобы не был доступен глобально
  return () => {
    for (const ref of refs) ref.delete(execute); // удаляем эффект во всех рефах, для сэт эффекта не будет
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
