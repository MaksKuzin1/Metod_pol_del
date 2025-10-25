// document.writeln("<h1>y = 5x-6*lnx-7</h1>")

function phi1(x) {
  return Math.exp((5 * x - 7) / 6);
}

function phi2(x) {
  return (6 * Math.log(x) + 7) / 5;
}

function iterate(phi, x0, epsilon = 1e-3, maxIter = 1000000) {
  let xPrev = x0;
  let xNext;
  let iter = 0;

  while (iter < maxIter) {
    xNext = phi(xPrev);
    if (Math.abs(xNext - xPrev) < epsilon) {
      return { root: xNext, iterations: iter + 1 };
    }
    xPrev = xNext;
    iter++;
  }

  return { root: xNext, iterations: iter, message: "Достигнуто max количество итераций" };
}

// Начальные приближения для каждого корня
const initial1 = 0.3;   
const initial2 = 2;  

const result1 = iterate(phi1, initial1);
const result2 = iterate(phi2, initial2);

// document.writeln(`Корень 1: ${result1.root}, Итераций: ${result1.iterations}<br>`);
// document.writeln(`Корень 2: ${result2.root}, Итераций: ${result2.iterations}`);

console.log("Первое ур : 5x - 6 * ln x - 7 = 0");

console.log(`Корень 1: ${result1.root}, Итераций: ${result1.iterations}`);
console.log(`Корень 2: ${result2.root}, Итераций: ${result2.iterations}`);

if (result1.message) console.log('Корень 1:', result1.message);
if (result2.message) console.log('Корень 2:', result2.message);

// Пишем 2 уравнение

console.log("Второе ур : ln x + x - 2 = 0");

function phi3(x) {
  return 2 - Math.log(x);
}

// Начальное приближение для корня
const initial3 = 2;

const result3 = iterate(phi3, initial3);

console.log(`Корень 1: ${result3.root}, Итераций: ${result3.iterations}`);
if (result3.message) console.log('Корень 1:', result3.message);

// Пишем 3 уравнение с синусом

console.log("Третье ур : sinx - x + 3 = 0");

function phi4(x) {
  return Math.sin(x) + 3;
}

// Начальное приближение для корня
const initial4 = 3;

const result4 = iterate(phi4, initial4);

console.log(`Корень 1: ${result4.root}, Итераций: ${result4.iterations}`);
if (result4.message) console.log('Корень 1:', result4.message);

