function* gen() {
  // Передаём вопрос во внешний код и ожидаем ответа
  let result = yield "2 + 2 = ?"; // (*)

  console.log(result);
}

let generator = gen();

let question = generator.next().value; // <-- yield возвращает значение
console.log(question); //"2 + 2 = ?"

generator.next(4); // --> передаём результат в генератор
