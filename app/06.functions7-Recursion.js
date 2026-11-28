console.log("Topic: Functions - Recursion, JS part 7");

// 😒============================== 01 ===================================
/* 
   Напишіть функцію fibo, яка отримує ціле число n та повертає n-й елемент
   послідовності Фібоначчі. Як відомо, у послідовності Фібоначчі 0-й
   елемент дорівнює 0, а 1-й елемент дорівнює 1. 
   Отже,послідовність Фібоначчі виглядає так: 0, 1, 1, 2, 3, 5, 8, 13, 21, ...
   бо 0й - 0, 1й - 1, 2й - 1 = 0 + 1, 3й - 2 = 1 + 1, 4й - 3 = 1 + 2
   5й - 5 = 2 + 3, 6й - 8 = 3 + 5, 7й - 13 = 5 + 8 і т.д.
   Рішення покажіть із рекурсією, із мемоізацією та ітеруючи по ряду чисел.
   Тобто, треба створити функцію fibo, яка підраховув числа Фібоначчі по
   формулі F0 = 0, F1 = 1, Fn = Fn-1 + Fn-2. Використайте в рішенні Named
   Function Expression (NFE).
*/
// Solution via recursion:
/*
   В основу рішення покладена послідовність Фібоначчі, яка починається з 0, 1, 
   і кожен елемент є сумою попередніх 2 елементів. Тобто послідовність на початку
   має вид:  0, 1, 1, 2, 3, 5, 8, 13, 21, ....
   Наприклад, 6-й елемент - це 8, тому що 3 + 5 = 8 (сума попередніх 2 елементів).
*/
const fibo1 = function fibonacci(n) {
  if (n === 0) {
    return 0;
  } else if (n === 1) {
    return 1;
  } else {
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
};

console.log(fibo1(6)); // 8 (Число фібоначчі за індексом 6)
/*
   Є вагоме застереження: рекурсія елегантна, але неефективна для великих n,
   оскільки вона переобчислює багато значень. Наприклад, fibo(40) буде дуже
   повільною. На практиці для підвищення продуктивності доведеться використовувати
   мемоізацію або ітерацію.
*/

/*Ось мемоізований рекурсивний варіант функції Фібоначчі. Він зберігає елегантність 
   рекурсії, але уникає перерахунку тих самих значень знову і знову.*/

function fibo2(n, memo = {}) {
  if (n in memo) return memo[n]; // одразу повертаємо закешований результат, якщо він існує
  if (n === 0) return 0;
  if (n === 1) return 1;

  memo[n] = fibo2(n - 1, memo) + fibo2(n - 2, memo);
  return memo[n];
}

console.log(fibo2(40)); // 102334155

// Solution via iterative fibonacci: (не рекурсивний)
function fiboIterative(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;

  let prev = 0,
    curr = 1;
  for (let i = 2; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}

// 😒============================== 02 ===================================
/* Напишіть функцію factorial, яка отримує ціле число n та повертає значення 
   факторіалу числа n. Тобто, функція factorial повинна обрахувати факторіал
   числа по формулі Fn = 1 * 2 *..*n. При цьому початок обчислених значень
   є такий: 0! = 1 a 1! = 1...
   Рішення покажіть із рекурсією, із мемоізацією та ітеруючи по ряду чисел.
*/
// Solution via recursion:
function factorial1(n) {
  if (n === 0 || n === 1) {
    return 1;
  } else {
    return n * factorial1(n - 1);
  }
}
// Tests:
console.log(factorial1(1)); // 1
console.log(factorial1(4)); // 24

// Solution via memoized recursion:
function factorial2(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n === 0 || n === 1) return 1;

  memo[n] = n * factorial2(n - 1, memo);
  return memo[n];
}
// Tests:
console.log(factorial2(6)); // 720
console.log(factorial2(10)); // 3628800

// Solution via iterative factorial:
function factorialIterative(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
// Tests:
console.log(factorialIterative(5)); // 120
/*Бо це працює так:
  ініціалізація результату result = 1.
  Починаємо з 1 бо множення на 1 не змінює значення
  Далі йдемо циклом з 2 до n. Тобто 
  для n = 5, цикл ітерації йде так: i = 2, 3, 4, 5.
  Множення крок за кроком:
    result = 1 × 2 = 2
    result = 2 × 3 = 6
    result = 6 × 4 = 24
    result = 24 × 5 = 120
    повертаємо result → 120.
*/

// 😒============================== 03 ===================================
/* Створіть функцію reverseString, яка приймає рядок на вхід і повертає
   його у зворотному порядку. Покажіть щонайменше 2 рішення: з використанням
   рекурсії та без.
 */
// Solution via Recursion:
/* Ідея рекурсивного рішення:
    1. Базовий випадок: якщо рядок порожній або має довжину 1
      тоді повертаємо цей рядок як є.
    2. Рекурсивний випадок: беремо останній символ і додаємо
      результат реверсу решти рядка.
*/
function reverseStringRecursive(str) {
  // Базовий випадок
  if (str.length <= 1) {
    return str;
  }

  // Рекурсивний випадок
  return str[str.length - 1] + reverseStringRecursive(str.slice(0, -1));
  // тут str.slice(0, -1) повертає рядок без останнього символу.
  // а тут рішення таке: беремо перший символ і переносимо його в кінець,
  // а решту рядка реверсуємо рекурсивно:
  // return reverseString(str.slice(1)) + str[0];
}
// Tests:
console.log(reverseStringRecursive("Hello")); // "olleH"
console.log(reverseStringRecursive("level")); // "level"
console.log(reverseStringRecursive("egnahc eht eB")); // "Be the change"

// Solution via Iterative version (loop instead of recursion):
function reverseStringIterative(str) {
  let reversed = ""; // ініціалізуємо порожній рядок для зворотного результату

  // перебираємо рядок з кінця до початку
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
// Tests:
console.log(reverseStringIterative("Bobby")); // "ybboB"
console.log(reverseStringIterative("Brown yellow fox")); // "xof wolley nworB"

// 😒============================== 04 ===================================
/* Паліндром — це рядок, який читається однаково зліва направо і справа наліво.
  1. Напишіть функцію isPalindrome, яка отримує рядок s та повертає true,
   якщо s є паліндромом, інакше — false. Покажіть щонайменше 2 рішення: з
   використанням рекурсії та без.
  2. Напишіть функцію isPalindromeNumber, яка приймає ціле число і повертає
    true, якщо це число є паліндромом, інакше — false. Отже, число-паліндром
    — це число, яке читається однаково зліва направо та справа наліво. Покажіть
    щонайменше 2 рішення: з використанням рекурсії та без.
 */
// Solution via reverse and compare:
function isPalindromeReverse(s) {
  let reversed = s.split("").reverse().join(""); // реверсуємо рядок
  return s === reversed; // порівнюємо оригінал і реверс
}
// Tests:
console.log(isPalindromeReverse("level")); // true
console.log(isPalindromeReverse("hello")); // false

// Solution via recursion (simple version):
/* Ідея:
  - Базовий випадок: якщо рядок порожній або має довжину 1 → це паліндром.
  - Рекурсивний випадок: порівнюємо перший і останній символи. Якщо вони
    однакові → рекурсивно перевіряємо середину рядка. Якщо різні → повертаємо false.
*/

function isPalindromeRecursiveSimple(s) {
  // базовий випадок
  if (s.length <= 1) {
    return true;
  }

  // порівнюємо перший і останній символи
  if (s[0] !== s[s.length - 1]) {
    // якщо перший і останній символи різні → не паліндром
    return false;
  }

  // рекурсивний виклик для середини рядка
  return isPalindromeRecursiveSimple(s.slice(1, s.length - 1));
}
// Tests:
console.log(isPalindromeRecursiveSimple("radar")); // true
console.log(isPalindromeRecursiveSimple("iteration")); // false

// Solution via Recursion advanced:
/* Алгоритм рішення буде:
    1. Уніфікація рядка: видаляємо пробіли, переводимо у нижній регістр.
    2. Створюєм Функцію check(str):
    3. Якщо рядок порожній або з одного символу → це паліндром.
    4. Якщо перший і останній символи різні → повертаємо false.
    5. Якщо вони однакові → викликаємо check для наступних символів рядка але без
       першого і останнього символів.
    6. Рекурсія поступово «обрізає» рядок з обох боків, доки не залишиться середина:
        Приклад "1234321"
        Перевірка: 1 і 1 → співпали.
        Викликаємо check("23432").
        Перевірка: 2 і 2 → співпали.
        Викликаємо check("343").
        Перевірка: 3 і 3 → співпали.
        Викликаємо check("4").
        "4" має довжину 1 → базовий випадок → true.
*/
// Solution via Recursion (більш зрозумілий варіант)
function isPalindromeRecursive1(s) {
  // 1. Уніфікуємо рядок: прибираємо пробіли та переводимо у нижній регістр
  let cleaned = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== " ") {
      cleaned += s[i].toLowerCase();
    }
  }

  // 2. Рекурсивна функція, яка працює без індексів
  function check(str) {
    // базовий випадок: якщо довжина 0 або 1 → паліндром
    if (str.length <= 1) {
      return true;
    }

    // якщо перший і останній символи не співпадають → не паліндром
    if (str[0] !== str[str.length - 1]) {
      return false;
    }

    // рекурсивний виклик: перевіряємо наступні символи в середину рядка
    // ми «обрізаємо» крайні символи і залишаємо середину - тобто рухаємось до середини
    return check(str.slice(1, str.length - 1));
  }

  // 3. Запускаємо перевірку - рекурсивний виклик уніфікованого рядка
  return check(cleaned);
}
/*Отже, ми дивимось на перший і останній символи. Якщо вони однакові → відкидаємо їх
  і перевіряємо наступні символи (другий зліва і другий справа). Це робиться через 
  slice(1, str.length - 1) — воно створює новий рядок без першого і останнього символів.
  Рекурсія повторює цей процес, доки ми не дійдемо до середини. Якщо всі пари співпали 
  це → паліндром. Якщо хоч одна пара різна → не паліндром.
*/
// Tests:
console.log(isPalindromeRecursive1("А")); // true
console.log(isPalindromeRecursive1("ABBA")); // true
console.log(isPalindromeRecursive1("step on no pets")); // true

// Solution via Recursion: Рекурсія триває, доки не дійдемо до середини рядка.
function isPalindromeRecursive(s) {
  let cleaned = ""; // створюємо уніфікований рядок

  // перебираємо рядок посимвольно
  for (let i = 0; i < s.length; i++) {
    // якщо символ не є пробілом
    if (s[i] !== " ") {
      // приводимо до нижнього регістру і додаємо до уніфікованого рядка
      cleaned += s[i].toLowerCase();
    }
  }

  // рекурсивна допоміжна функція
  function check(left, right) {
    // left — індекс символу зліва (починається з 0)
    // right — індекс символу справа (починається з останнього символу)

    // базовий випадок: якщо індекси перетнулися або зрівнялися
    if (left >= right) {
      return true; // всі символи співпали
    }

    // якщо символи не співпадають → не паліндром
    if (cleaned[left] !== cleaned[right]) {
      return false;
    }

    // рекурсивний виклик: рухаємося до центру
    return check(left + 1, right - 1);
  }

  // тут ми вперше задаємо left і right:
  // left = 0 (перший символ), right = cleaned.length - 1 (останній символ)
  return check(0, cleaned.length - 1);
}

// Tests
console.log(isPalindromeRecursive("121")); // true
console.log(isPalindromeRecursive("step on no pets")); // true
console.log(isPalindromeRecursive("Anna")); // true
console.log(isPalindromeRecursive("A")); // true

// Solution via Iterative version (loop instead of recursion)
function isPalindromeIterative(s) {
  let cleaned = ""; // створюємо уніфікований рядок

  // перебираємо рядок посимвольно
  for (let i = 0; i < s.length; i++) {
    // якщо символ не є пробілом
    if (s[i] !== " ") {
      // приводимо до нижнього регістру і додаємо до уніфікованого рядка
      cleaned += s[i].toLowerCase();
    }
  }

  // визначаємо індекси зліва та справа
  let left = 0;
  let right = cleaned.length - 1;

  // рухаємося з обох боків до центру
  while (left < right) {
    // якщо символи не співпадають → не паліндром
    if (cleaned[left] !== cleaned[right]) {
      return false;
    }
    left++; // беремо наступний символ зліва
    right--; // беремо попередній символ справа
  }

  // якщо всі символи співпали → паліндром
  return true;
}
// Tests:
console.log(isPalindromeIterative("1234321")); // true
console.log(isPalindromeIterative("bob")); // true
console.log(isPalindromeIterative("test")); // false

// можна і так вирішити
function isPalindromeIterative2(s) {
  // 1. Уніфікуємо рядок: прибираємо пробіли та переводимо у нижній регістр
  let cleaned = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== " ") {
      cleaned += s[i].toLowerCase();
    }
  }

  // 2. Перевіряємо символи з обох боків
  for (
    let left = 0, right = cleaned.length - 1;
    left < right;
    left++, right--
  ) {
    if (cleaned[left] !== cleaned[right]) {
      return false; // якщо хоч одна пара не співпала → не паліндром
    }
  }

  // 3. Якщо всі символи співпали → паліндром
  return true;
}

// Solutions for isPalindromeNumber:
// Ідея: перетворюємо число у рядок і використовуємо той же підхід, що і для рядків.
function isPalindromeNumber3(num) {
  // перетворюємо число у рядок
  let str = num.toString();

  // використовуємо той же підхід, що і для рядків
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}

// Solution via recursion for isPalindromeNumber:
function isPalindromeNumberRecursive2(num) {
  let str = num.toString(); // перетворюємо число у рядок

  // рекурсивна допоміжна функція для перевірки паліндрома
  function check(left, right) {
    if (left >= right) return true; // базовий випадок: якщо індекси перетнулися або зрівнялися
    if (str[left] !== str[right]) return false; // якщо символи не співпадають → не паліндром

    return check(left + 1, right - 1); // рекурсивний виклик для наступних символів
  }

  return check(0, str.length - 1); // запускаємо перевірку з початку і кінця рядка
}

// Solution via convert into the string than reverse and compare:
// перетворюємо число в рядок, перевертаємо рядок і порівнюємо з його перевернутою версією
function isPalindromeNumber1(num) {
  // якщо вхід може бути нецілим або нечислом — можна додати перевірки
  const s = String(num);
  // від'ємні числа не вважаємо паліндромами через знак '-'
  if (s[0] === "-") return false;
  const rev = s.split("").reverse().join("");
  return s === rev;
}
console.log(isPalindromeNumber1(121)); // true
console.log(isPalindromeNumber1(123)); // false

// Solution via reverse the number as it is and compare with original number:
function isPalindromeNumber2(num) {
  if (!Number.isInteger(num)) return false; // перевірка на ціле число
  if (num < 0) return false; // мінус робить його не паліндромом
  if (num >= 0 && num < 10) return true; // однозначні — паліндроми

  let original = num; // зберігаємо оригінальне число для порівняння
  let reversed = 0; // ініціалізуємо перевернуте число

  // поки число більше 0, беремо останню цифру і додаємо її до перевернутого числа
  while (num > 0) {
    const digit = num % 10; // беремо останню цифру
    reversed = reversed * 10 + digit; // додаємо її до перевернутого числа
    num = Math.floor(num / 10); // видаляємо останню цифру з числа
  }

  return original === reversed; // true - якщо оригінал і перевернуте число однакові
}
console.log(isPalindromeNumber2(94749)); // true
console.log(isPalindromeNumber2(972791)); // false

// Solution via recursion for isPalindromeNumber:
function isPalindromeNumberRecursive1(num) {
  let str = num.toString(); // перетворюємо число у рядок

  // рекурсивна допоміжна функція для перевірки паліндрома
  function check(left, right) {
    if (left >= right) return true; // базовий випадок: якщо індекси перетнулися або зрівнялися
    if (str[left] !== str[right]) return false; // якщо символи не співпадають → не паліндром

    return check(left + 1, right - 1); // рекурсивний виклик для наступних символів
  }

  return check(0, str.length - 1); // запускаємо перевірку з початку і кінця рядка
}
console.log(isPalindromeNumberRecursive1(12321)); // true
console.log(isPalindromeNumberRecursive1(6789)); // false

// 😒============================== 05 ===================================
/* Напишіть функцію lcp, яка отримує масив рядків і повертає найдовший
   спільний префікс. Наприклад:
    ["somehow", "somewhat", "something", "some"] -> "some"
    ["maximum", "minimum"] -> "m"
    ["llo", "lloon"] -> "llo"
*/
// Solution via iterative
/*
    Алгоритм (ітеративний, простий):
    Беремо перший рядок як базу для порівняння.
    Перевіряємо кожен символ цього рядка з відповідним символом у всіх інших рядках.
    Якщо всі збігаються → додаємо символ до префіксу.
    Якщо хоч один не збігся → зупиняємось.
*/
function lcp(strings) {
  if (strings.length === 0) return ""; // якщо масив порожній

  let prefix = ""; // накопичуємо спільний префікс
  let first = strings[0]; // беремо перший рядок як базу

  // йдемо по символах першого рядка
  for (let i = 0; i < first.length; i++) {
    let char = first[i]; // поточний символ

    // перевіряємо цей символ у всіх інших рядках
    for (let j = 1; j < strings.length; j++) {
      // якщо рядок закінчився або символ не збігається
      if (i >= strings[j].length || strings[j][i] !== char) {
        return prefix; // зупиняємось і повертаємо результат
      }
      /*
        Це означає: якщо хоча б один рядок закінчився або символи не збігаються
        то зупиняйся, спільний префікс знайдено, бо:
        - рядок i >= strings[j].length означає - ми перебираємо символи першого 
        рядка (first). Якщо індекс i виходить за межі іншого рядка (strings[j]),
        це значить, що цей рядок закінчився раніше. Тоді спільний префікс не може
        бути довшим за цей рядок.
        - рядок strings[j][i] !== char означає - якщо символ у рядку strings[j] на 
        позиції i не збігається з символом char (який ми взяли з першого рядка),
        то спільний префікс закінчився.
      */
    }

    // якщо символ збігся у всіх рядках → додаємо його до префіксу
    prefix += char;
  }

  return prefix;
}
// Приклади
console.log(lcp(["somehow", "somewhat", "something", "some"])); // "some"
console.log(lcp(["maximum", "minimum"])); // "m"
console.log(lcp(["llo", "lloon"])); // "llo"
console.log(lcp(["abc", "def"])); // нічого - пустий рядок

// Solution via recursion
/*
    У рекурсивному варіанті ми теж рухаємось зліва направо символ за символом, але
    замість циклу використовуємо рекурсивні виклики check(index + 1).
*/
function lcpRecursive(strings) {
  if (strings.length === 0) return "";

  function check(index) {
    // якщо індекс виходить за межі будь-якого рядка → повертаємо префікс
    for (let j = 0; j < strings.length; j++) {
      if (index >= strings[j].length) {
        return strings[0].slice(0, index); //
      }
    }

    let char = strings[0][index];

    // якщо символ не збігається у будь-якому рядку → повертаємо префікс
    for (let j = 1; j < strings.length; j++) {
      if (strings[j][index] !== char) {
        return strings[0].slice(0, index);
      }
    }

    // якщо символ збігся → перевіряємо наступний
    return check(index + 1);
  }

  return check(0);
}
// Tests:
console.log(
  lcpRecursive([
    "This is an example",
    "This is an long example",
    "This is how?",
    "This isyours",
  ]),
); // This is

// 😒============================== 06 ===================================
/* Напишіть функцію merge, яка отримує два відсортовані масиви цілих
   чисел і повертає об'єднаний масив цих двох відсортованих масивів.
    Приклади:
    [1,5,7], [2, 6, 9] -> [1, 2, 5, 6, 7, 9]
    [-1, 5], [0, 9] -> [-1, 0, 5, 9]
    Покажіть 2 варіанти рішення один з яких використовує рекурсію.
*/
// Solution via iteration:
/*
    Алгоритм рішення буде таким:
    Створюємо два індекси i і j, які починають з 0.
    Порівнюємо a1[i] і a2[j].
    Якщо a1[i] <= a2[j] → додаємо a1[i] у результат і рухаємо i.
    Інакше → додаємо a2[j] і рухаємо j.
    Повторюємо, доки один масив не закінчиться.
    Додаємо залишок іншого масиву.
*/
function merge1(a1, a2) {
  let result = [];
  let i = 0,
    j = 0;

  // поки є елементи в обох масивах
  while (i < a1.length && j < a2.length) {
    if (a1[i] <= a2[j]) {
      result.push(a1[i]);
      i++;
    } else {
      result.push(a2[j]);
      j++;
    }
  }

  // додаємо залишки
  while (i < a1.length) {
    result.push(a1[i]);
    i++;
  }

  while (j < a2.length) {
    result.push(a2[j]);
    j++;
  }

  return result;
}
// Tests:
console.log(merge1([1, 3, 5], [2, 4])); // [1, 2, 3, 4, 5]

// Solution via recursion:
/*
    На кожному кроці ми дивимось на перші елементи обох масивів.
    Беремо менший і додаємо його в результат.
    Потім рекурсивно викликаємо merge для 'залишків' масивів.
    Базовий випадок: якщо один масив порожній → повертаємо інший.
*/
function merge2(a1, a2) {
  // базові випадки
  if (a1.length === 0) return a2;
  if (a2.length === 0) return a1;

  // рекурсивний крок
  if (a1[0] <= a2[0]) {
    // беремо перший елемент з a1 і додаємо до результату
    return [a1[0]].concat(merge2(a1.slice(1), a2));
  } else {
    // беремо перший елемент з a2 і додаємо до результату
    return [a2[0]].concat(merge2(a1, a2.slice(1)));
  }
}
// Tests:
console.log(merge2([-3, 0, 12, 32, 54], [-3, -1, 1, 13, 48, 49, 50]));
// [-3, -3, -1, 0, 1, 12, 13, 32, 48, 49, 50, 54]
console.log(merge2([1, 2, 4], [2, 3])); // [1, 2, 2, 3, 4]
/*
     Це рекурсивне рішення показує «розкладання задачі на менші підзадачі»:
     кожен крок бере мінімальний елемент і делегує решту рекурсії. Ось
    покроково (для масивів [1,3,5] і [2,4]):

    Порівнюємо 1 і 2 → менший 1.
    Результат: [1] + merge([3,5], [2,4]).

    Порівнюємо 3 і 2 → менший 2.
    Результат: [1,2] + merge([3,5], [4]).

    Порівнюємо 3 і 4 → менший 3.
    Результат: [1,2,3] + merge([5], [4]).

    Порівнюємо 5 і 4 → менший 4.
    Результат: [1,2,3,4] + merge([5], []).

    Другий масив порожній → повертаємо [5].

    Остаточний результат: [1,2,3,4,5].
*/

// 😒============================== 07 ===================================
/* Щотижня в Coddy більше користувачів, ніж попереднього тижня. Функція рекурсії,
  яка представляє кількість користувачів Coddy за тиждень, виглядає так:
  Якщо попереднього тижня було x користувачів, а цього тижня – y користувачів,
  то наступного тижня Coddy матиме x + 3y користувачів. Отже, першого тижня
  Coddy мав 0 користувачів, а другого – 1 користувача.
  Напишіть функцію getUsers, яка отримує ціле число n та повертає кількість
  користувачів Coddy за n-й тиждень.

  Приклад 1:
  Вхідні дані: 3
  Очікуваний вихід: 3 бо на третьому тижні Coddy матиме кількість користувачів,
  яку він мав на першому тижні, плюс подвоєну кількість користувачів, яку він мав
  на другому тижні, що дасть 1*0+3*1=3.

  Приклад 2:
  Вхідні дані: 4
  Очікуваний вихідний результат: 10

  Приклад 3:
  Вхідні дані: 5
  Очікуваний вихідний результат: 33
  
  Обмеження: 1 < n < 20
*/
// Solution:
/*
  Ми маємо рекурентне співвідношення для щотижневих користувачів Кодді:
    𝑈𝑛 = 𝑈𝑛−2 + 3⋅𝑈𝑛−1
  з базовими випадками:
    Тиждень 1: 𝑈1 = 0
    Тиждень 2: 𝑈2 = 1
  Нам потрібно обчислити 𝑈𝑛 для 1 < 𝑛 <20.

  Алгоритм рішення:
  1. Базові випадки
    - Якщо 𝑛 = 1, повернути 0.
    - Якщо 𝑛 = 2, повернути 1.
  2. Повторюваність для 𝑛 ≥ 3, обчислити рекурсивно:
    𝑈𝑛 = 𝑈𝑛−2 + 3⋅𝑈𝑛−1
  3. Вибір реалізації рішення через :
    a) Ітераційний DP (цикл від 3 до n та збереження результатів у масиві) бо 
       ітерація безпечніша для обмежень (без переповнення стеку, швидко);
    b) Рекурсивна функція (прямий переклад формули).
*/
function getUsers1(n) {
  // базовий випадок
  if (n === 1) return 0;
  if (n === 2) return 1;

  // ініціалізація перших двох тижнів
  let u1 = 0; // week 1
  let u2 = 1; // week 2
  let uN = 0;

  // підрахунок користувачів для 3..n використовуючи закономірність збільшення
  for (let i = 3; i <= n; i++) {
    uN = u1 + 3 * u2; // закономірність
    u1 = u2; // використання закономірності для подальших тижнів
    u2 = uN;
  }

  return uN;
}
//Tests:
console.log(getUsers1(3)); // 3
console.log(getUsers1(4)); // 10
console.log(getUsers1(5)); // 33

// solution via classic recursive function
function getUsers2(n) {
  // Base cases
  if (n === 1) return 0;
  if (n === 2) return 1;

  // Recursive case: use the recurrence relation
  return getUsers(n - 2) + 3 * getUsers(n - 1);
}
// Tests:
console.log(getUsers2(12)); // 141481
console.log(getUsers2(19)); // 606529080

// 😒============================== 08 ===================================
/* Скільки різниих методів можна використати, щоб піднятися на вершину
   сходів з n сходинками, якщо дозволено підніматися лише на 1 або 2 сходинки
   за один раз? Приклад:
    Вхідні дані: n = 2
    Вихідні дані: 2
    Пояснення: Щоб піднятися на вершину сходів з 2 сходинками, можна або піднятися
    на 1 сходинку двічі, або піднятися на 2 сходинки одночасно. Таким чином, існує
    2 різних способи піднятися на вершину.

    Приклад:
    Вхідні дані: n = 3
    Вихідні дані: 3
    Пояснення: Щоб піднятися на вершину сходів з 3 сходинками, можна піднятися
    на 1 сходинку тричі, піднятися на 1 сходинку, а потім на 2 сходинки, або
    піднятися на 2 сходинки, а потім на 1 сходинку. Таким чином, існує 3 різних
    способи піднятися на вершину.

    Приклад:
    Вхідні дані: n = 4
    Вихідні дані: 5
    Пояснення: Щоб піднятися на вершину сходів з 4 сходинками, ось 5 варіантів:
    1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 1, 2, 2. Де кожне число представляє підйом
    на 1 або 2 сходинки за раз, і порядок має значення.
*/
// Solution:
/* Щоб дістатися до сходинки n, можна прийти з:
    n-1 (зробивши крок на 1), або
    n-2 (зробивши крок на 2).
   Тобто кількість способів для n дорівнює: 𝑤𝑎𝑦𝑠(𝑛) = 𝑤𝑎𝑦𝑠(𝑛−1) + 𝑤𝑎𝑦𝑠(𝑛−2)
   Це фактично послідовність Фібоначчі, тільки з іншими початковими умовами:
    ways(1) = 1
    ways(2) = 2
   Тобто задачу можна вирішити рекурсією, як:
*/
function climb_stairs1(n) {
  if (n <= 2) return n; // базові випадки
  return climb_stairs(n - 1) + climb_stairs(n - 2);
}
// Tests:
console.log(climb_stairs1(2)); // 2
console.log(climb_stairs1(3)); // 3
/* Це рішення працює, але воно дуже повільне для великих n, бо викликає багато
  повторних обчислень. Наприклад, climb_stairs(40) вже буде дуже довго рахувати.
  Тому для оптимізації, можна додати memoization (збереження результатів у 
  словнику). Таке рішення вже працює значно швидше і навіть з великим n.
*/
function climb_stairs2(n, memo = {}) {
  if (n <= 2) return n;

  if (memo[n]) return memo[n]; // якщо вже рахували — повертаємо

  memo[n] = climb_stairs(n - 1, memo) + climb_stairs(n - 2, memo);
  return memo[n];
}
console.log(climb_stairs2(9)); // 55

// Solution via dynamic programming:
/*
  dp — це скорочення від dynamic programming (динамічне програмування). Ідея
  проста: ми зберігаємо вже обчислені результати для менших підзадач, щоб не 
  рахувати їх знову. У цій задачі:
    Ми будуємо масив поступово:
    dp[1] = 1
    dp[2] = 2
    dp[i] = dp[i-1] + dp[i-2] де dp[i] буде означає кількість способів дістатися
                              до сходинки i.
*/
function climb_stairs3(n) {
  if (n <= 2) return n; // базові випадки

  // dp[i] буде зберігати кількість способів дістатися до сходинки i
  const dp = new Array(n + 1); // створюємо масив довжиною n + 1, щоб індекси йшли від 0 до n.
  dp[1] = 1;
  dp[2] = 2;

  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2]; // формула DP - динамічного програмування
  }

  return dp[n];
}
console.log(climb_stairs3(13)); // 377

// 😒============================== 09 ===================================
/* Напишіть функцію power для обчислення степеня числа. Покажіть щонайменше
   2 рішення: з використанням рекурсії та без.
*/
// Solution via iteration:
/* Алгоритм
  1. Ініціалізувати результат як 1.
  2. Множити результат на основу багаторазово, точно помноживши його на показник
     степеня. Це імітує основу i показник степеня
  3.Повернути результат.
*/
function power1(base, exponent) {
  let result = 1; // починаємо з 1 (нейтральний елемент)

  // множимо результат (основу) на себе exponent разів
  for (let i = 0; i < exponent; i++) {
    result *= base; // множимо основу на поточний результат
  }

  return result; // виводимо результат
}
console.log(power1(2, 3)); // 8

// Solution via recursive1:
function power2(base, exponent) {
  if (exponent == 1) {
    return base;
  } else {
    return base * power2(base, exponent - 1);
  }
}
console.log(power2(3, 3)); // 27

// Solution via recursive2:
function power3(base, exponent) {
  if (exponent === 0) return 1; // база рекурсії
  if (exponent === 1) return base; // другий базовий випадок

  return base * power3(base, exponent - 1);
}
console.log(power3(2, 2)); // 4

// Solution via build-in operator:
function powerBuiltin(base, exponent) {
  return base ** exponent;
}
console.log(powerBuiltin(3, 2)); // 9

// 😒============================== 10 ===================================
/* Сума від 1 до n. Напишіть функцію sum, яка приймає число n і повертає
   суму чисел від 1 до n. Є два класичні способи вирішення: рекурсивно та
   ітеративно. Крім того, є також і вбудоване рішення через формулу суми
   арифметичної прогресії. Покажіть ці рішення.
*/
// Solution:
function sumRecursive(n) {
  if (n === 1) return 1; // базовий випадок
  return n + sumRecursive(n - 1); // рекурсивний випадок
}
console.log(sumRecursive(5)); // 15

// Solution via iteration:
function sumIterative(n) {
  let total = 0; // ініціалізуємо суму
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}
console.log(sumIterative(10)); // 55

// Solution via built-in formula:
function sumBuiltin(n) {
  return (n * (n + 1)) / 2;
}
console.log(sumBuiltin(8)); // 36

// 😒============================== 11 ===================================
/* Напишіть функцію isPrime, яка приймає ціле число num і повертає true,
   якщо num — просте число, а в іншому разі — false. Покажіть рішення через
   рекурсію.
*/
// Solution:
/* Просте число — це таке число, яке має лише два дільники: 1 i саме себе.
   І все. Якщо знайдеться будь‑який інший дільник, то число вже не просте.
   Бо будь‑яке складене число можна розкласти на добуток простих.
   Приклади: 2 → просте (ділиться тільки на 1 і 2). 3 → просте (тільки на 1 і 3).
   4 → не просте (бо ділиться на 2). 5 → просте (тільки на 1 і 5).
   9 → не просте (бо ділиться на 3).
   Отже, щоб перевірити, чи є число простим, достатньо перевірити, чи ділиться
   воно на будь-яке число від 2 до num - 1. Якщо знайдено хоча б один дільник
   то число не просте. Якщо жодного не знайдено → просте. 
   Логіка рекурсивногорішення може бути такою:
   1. Починаємо перевірку з divisor = 2.
   2. Якщо знайдено дільник → одразу false.
   3. Якщо дійшли до num - 1 без дільників → true.
   4. Кожен рекурсивний виклик перевіряє наступний дільник.
   Для розуміння, Divisor (дільник) — це число, яким ми пробуємо поділити наше num.
   Наприклад, якщо ми перевіряємо num = 13, то починаємо з divisor = 2, потім 3, 4, 5…
   і дивимось, чи ділиться 13 % divisor === 0. Якщо знайдемо хоча б один дільник (крім
   1 і самого числа) → число не просте. Якщо жодного не знайдемо → число просте.
*/
function isPrimeRecursive(num, divisor = 2) {
  // базові випадки
  if (num <= 1) return false; // 0 і 1 не прості
  if (num === 2) return true; // 2 — просте
  if (num % divisor === 0) return false; // знайшли дільник → не просте

  if (divisor === num - 1) return true; // перевірили всі можливі дільники

  // рекурсивний випадок
  return isPrimeRecursive(num, divisor + 1); // рекурсивно перевіряємо наступний дільник
}
console.log(isPrimeRecursive(17)); // true
console.log(isPrimeRecursive(15)); // false

// 😒============================== 12 ===================================
/* Напишіть функцію findMin, яка приймає масив цілих чисел і повертає
   мінімальне число. Рішення має бути рекурсивним.
*/
// Solution via ternary operator and recursion:
function findMin(arr) {
  if (arr.length === 0) return undefined; // або null, або throw — залежить від вимог

  if (arr.length === 1) return arr[0]; // базовий випадок: якщо масив містить лише один елемент, повертаємо його

  let minOfRest = findMin(arr.slice(1)); // рекурсивно викликаємо функцію для підмасиву без першого елемента

  // порівнюємо перший елемент з мінімальним значенням підмасиву та повертаємо менше
  return arr[0] < minOfRest ? arr[0] : minOfRest;
}
console.log(findMin([10, 5, 8, 2, 9])); // 2
