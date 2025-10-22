// алгоритмы (факториал, дерево)

// выход по условию

function countdown(n) {
  if (n === 0) return;
  console.log(n);
  countdown(n - 1);
}

countdown(3);
// 3
// 2
// 1

// task 2 - factorial

function factorial(n) {
  if (n === 1) return 1; // Базовый случай (остановка рекурсии)
  return n * factorial(n - 1); // Рекурсивный вызов
}

console.log(factorial(5)); // 120

// factorial(5)
// → 5 * factorial(4)
// → 5 * 4 * factorial(3)
// → 5 * 4 * 3 * factorial(2)
// → 5 * 4 * 3 * 2 * factorial(1)
// → 5 * 4 * 3 * 2 * 1 = 120