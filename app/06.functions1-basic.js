console.log("Topic: JS, Functions, part 1");

// 😒============================== 01 ===================================
// Що таке ключове слово "this"? Як воно визначається?
// Answer:
/* У більшості випадків ключове слово "this" визначається тим як функція
   була викликана. Воно не може бути визначено під час виконання функції
   та може мати різні значення кожен раз коли функція викликається. 
   Можна змінити значення "this" використавши .call(), .apply() та .bind()
   методи. Tакож, значення "this" еквівалентне значенню об’єкта, що викликав
   цю функцію. Ключовому слову "this" не призначається значення до тих
   пір доки об’єкт не викличе функцію де "this" є визначено.

   1. Ключове слово "this" на глобальному рівні (global scope):
   Коли функції виконуються в глобальній області видимості, значення "this"
   є об’єктом "Window". Це тому, що коли ми викликаємо функцію в глобальній
   області видимості, за замовчуванням вона викликається для об’єкта "Window".
   У строгому режимі значення "this" у глобальному контексті буде "undefined".
   var myFunciton = function(){
      console.log(this); // Window чи undefined (в строгому режимі)
      console.log(this=== window); // true бо запис myFunction() є еквівалентрним запису window.myFuntion()
   }
   myFunction();

   2. Коли функція викликається як метод об’єкта, її "this" встановлюється
   на об’єктi, для якого викликається метод.
      var val = 37;
      var myObj = {
         val : 10,
         someFunction : function(){
            console.log(this.val); // Output: 10 бо значення "this" встановлюється на об’єкті myObj
            console.log(window.val); // Output: 37
            console.log(this === myObj); // Output: true
            console.log(this); // Output: myObj object
         }
      }
      myObj.someFunction();

   3. Коли функція використовується як конструктор (з ключовим словом "new"),
   її "this" прив'язується до нового об’єкта, що створюється.
      function ConstructorFunc(value){
         this.someValue = value;
      }
      var obj1 = new ConstructorFunction(20);
      console.log(obj1.someValue); // Output: 20
      var obj2 = new ConstructorFunction(42);
      console.log(obj2.someValue); // Output: 42

   4. Ключове слово "this" у Immediately Invoked Function expression (IIFE)
   Ключове слово "this" у виразі функції, що негайно викликається (IIFE) значення 
   "this" завжди дорівнює об’єкту "Window". Розглянемо приклад:
      4.1. коли IIFE поза межами будь-якої функції:
         (function() {
            console.log(this); // Output: Window object
         })();
      4.2. коли IIFE всередині об’єкта
         var obj = {};
         var someFunc = function() {
            console.log("Function\'s this"); // Function's this
            console.log(this === obj); // true
            console.log('++++++++++++++++++++++++++');

            (function() {
               console.log("IIFE\'s this"); // IIFE's this
               console.log(this); // Output: Window object
               console.log("IIFE"); // IIFE
            })()
         };
         obj.func = someFunc;
         obj.func();

         Це пояснюється тим, що значення "this" всередині функції дорівнює об'єкту
         для якого вона викликається. Адже someFunc викликається для "obj", отже,
         значення "this" всередині someFunc дорівнює "obj". А от IIFE викликається
         самостійно, його не викликав жодний об'єкт. Тому значення "this" всередині
         IIFE дорівнює об'єкту "Window".

   5. Всередині обробника подій значення "this" дорівнює елементу, для якого спрацьовує
   подія. Розглянемо це на прикладі події click.
   <body>
      <div id="divId">
         Hello
      </div>
      <script type="text/javascript">
         var id = document.getElementById('divId').addEventListener('click', clickMe, false);

         function clickMe(event) {
            console.log(event.currentTarget);
            console.log("CLick Me");
            console.log(this); // <div id="divId">...
         }
	   </script>
   </body>
   Коли ми клацаєм на div, у консолі ми бачимо, що значення "this" дорівнює елементу "div",
   на якому ми клацнули.
*/

// 😒============================== 02 ===================================
/* Маємо функцію introduce, яка використовує спеціальне ключове слово 'this'
   для передачі контенту title, що визначений в об’єктах lecturer та student.
   Покажіть, як викликати цю функцію із цим контентом та інших аргументів
   використавши метод call()? Іншими аргументами функції є ім’я та фамілія:
      - lecturer: firstName = 'Derek', lastName = 'Asencheim'
      - student: firstName = 'Nike', lastName = 'Terner'
      - student: firstName = 'Mark-Andre', lastName = 'Machony'
*/
function introduce(firstName, lastName) {
  console.log(`Hello, I am ${this.title} ${firstName} ${lastName}.`);
}
const lecturer = {
  title: "Dr.",
};
const student = {
  title: "student",
};

// Solution via call method:
/* the call() method of Function instances calls this function with
   a given "this" value and arguments provided individually */
introduce.call(lecturer, "Derek", "Asencheim"); // "Hello, I am Dr. Derek Asencheim."
introduce.call(student, "Nike", "Terner"); // "Hello, I am student Nike Terner."
introduce.call(student, "Mark-Andre", "Machony"); // "Hello, I am student Mark-Andre Machony."

// 😒============================== 03 ===================================
/* Маємо функцію greet, яка використовує спеціальне ключове слово 'this' для
   передачі контенту title, що визначений в об’єктi agent. Покажіть, як викликати
   цю функцію із цим контентом та іншими аргументами використавши метод apply?
   Інші аргументи функції є вітання різними мовами та ім’я агента з нерухомості:
      salutation = 'Вітання!', name = 'Тарас',
      salutation = 'Greetings!', name = 'John',
      salutation = 'Salutation!', name = 'Sharlise',
      salutation = 'Gruß!', name = 'Fritz',
      salutation = 'Saludo!', name = 'Carlos',
      salutation = '挨拶!', name = 'Saki',
*/
function greet(salutation, name) {
  console.log(`${salutation}, ${this.title} ${name}`);
}
const agent = {
  title: "real-estate agent",
};

// Solution:
/* the apply() method of Function instances calls this function with a given
   "this" value, and arguments provided as an array (or an array-like object) */
greet.apply(agent, ["Вітання!", "Тарас"]); // Вітання!, real-estate agent Тарас
greet.apply(agent, ["Greetings!", "John"]); // Greetings!, real-estate agent John
greet.apply(agent, ["Salutation!", "Sharlise"]); // Salutation!, real-estate agent Sharlise
greet.apply(agent, ["Gruß!", "Fritz"]); // Gruß!, real-estate agent Fritz
greet.apply(agent, ["Saludo!", "Carlos"]); // Saludo!, real-estate agent Carlos
greet.apply(agent, ["挨拶！", "Saki"]); // 挨拶!, real-estate agent Saki

// 😒============================== 04 ===================================
/* Маємо об’єкт player, який параметрами має ім’я (name) і рівень здоров’я (health)
   та метод, що обчислює втрату рівня здоров’я гравця, що використовує ключове
   слово "this" для доступу до параметрів цього об’єкта.
   Додайте метод getStatus до об’єкта player, який повертає рядок з іменем та станом
   здоров’я гравця, використовуючи ключове слово this. Очікуваний результат має
   бути: "Knight has 70 health".
*/
// Solution:
/* Ключове слово "this" у JavaScript посилається на об'єкт, який наразі
   виконує код. Воно дозволяє отримати доступ до властивостей та методів
   поточного об'єктy.*/
const player = {
  name: "Knight",
  health: 100,

  takeDamage: function (damage) {
    this.health -= damage;
  },

  getStatus: function () {
    return this.name + " has " + this.health + " health";
  },
};
player.takeDamage(30);
console.log(player.getStatus()); // Knight has 70 health

// 😒============================== 05 ===================================
/* Створіть анонімну функцію, яка повинна вивести повідомлення 'Some message'
   у коноль. ця функція є обробником події click для кнопки. Також виведіть у
   консоль, що показує ключове слово this.
*/
const button = document.getElementById("btn-create-promise"); // визначемо node button

// Solution via function declaration:
const handler1 = function () {
  console.log("Some message");
  console.log(this); // <button id="btn-create-promise" type="button">Create Promise</button>
};
button.addEventListener("click", handler1);

// Solution via arrow function
const handler2 = () => {
  console.log("Some message");
  console.log(this); // {} - тому що стрілкова фукнція не має свого this
};
button.addEventListener("click", handler2);

// Solution via IIFE
(function () {
  const button = document.getElementById("btn-create-promise");
  const handler3 = function () {
    console.log("Some message");
    console.log(this); // <button id="btn-create-promise" type="button">Create Promise</button>
  };
  button.addEventListener("click", handler3);
})();

// 😒============================== 06 ===================================
/* Для чого використовують 'сlosure' (замикання) в JavaScript? Покажіть
   сутність замикання на прикладі використавши для цього дані:
   function outerFunction(){}, function innerFunction() {},
   const outerVariable = 'I am from outer function'.
*/
// Solution:
/* Замикання зазвичай використовуються для створення приватних змінних та 
 інкапсуляції в JavaScript. Визначаючи змінні всередині зовнішньої функції
 та повертаючи внутрішню функцію, яка отримує доступ до цих змінних та змінює
 їх, можна контролювати доступ до цих данних та маніпулювати ними. Це дозволяє
 приховувати інформацію та уникати глобального забруднення простору іменами.
 Замикання часто використовуються в таких сценаріях, як обробники подій, зворотні
 виклики та підтримка стану у функціональному програмуванні. Вони надають спосіб
 створення постійних посилань на "замкнуті" змінні. Отже, рішення буде таким:
*/
function outerFunction() {
  const outerVariable = "I am from outer function";

  function innerFunction() {
    console.log(outerVariable); // посилання на змінну зовнішньої функції
  }

  return innerFunction;
}
const closure = outerFunction();
closure(); // I am from outer function

// 😒============================== 07 ===================================
/* Створіть функцію conc, яка повинна конкатенувати значення двух параметрів
   a і b та повертає рядок. Для рішення використайте Function Declaration
   Statement (FDS). Для розуміння FDS викликайте функцію до її створення.
   Тестові дані: a = '1', b = '1', result1 = '11' або a = 1, b = 1, result2 = '11'
   Потім на основі рішення, створіть варіант конструкції IIFE, за допомогою
   якої буде виконуватись функція conc. Аргументи IIFE для візміть довільні.
*/
// викликали до створення:
let result1 = conc1("1", "1");
console.log(result1); // "11"

// Solution via String():
function conc1(a, b) {
  return String(a) + String(b);
}

// викликали до створення
let result2 = conc2(1, 1);
console.log(result2); // "11"

// Solution via template strings:
function conc2(a, b) {
  return `${a}${b}`; // шаблонні строки завжди повертають рядок символів
}

// Solution via object's metod:
function createSomeObj() {
  return {
    conc3: conc,
  };

  function conc(a, b) {
    return `${a}${b}`;
  }
}
console.log(createSomeObj().conc3("1", "1")); // "11"
console.log(createSomeObj().conc3(1, 1)); // "11"

// Solution via IIFE:
(function conc4(a, b) {
  console.log(String(a) + String(b)); // "42"
})(4, 2);
// або
(function conc5(a, b) {
  console.log(`${a}${b}`); // "42"
})("4", "2");

// 😒============================== 08 ===================================
/* Створіть функцію comp, яка повинна порівнювати значення двох параметрів
   a та b і повертати 1, якщо вони рівні та -1, якщо вони не рівні. У своєму
   рішенні застосуйте Function Definition Expression (FDE). Викликайте
   функцію до її створення. Для тестування візьміть такі дані:
   a = 'abc', b = 'abc', result = 1 та a = 'abC', b = 'abc', result = -1
*/
// Solution via if or ternary operartor:
const result3 = comp("abc", "abc");
console.log(result3); // 1
const result4 = comp("abC", "abc");
console.log(result4); // -1

function comp(a, b) {
  if (a === b) {
    return 1;
  }
  return -1;
  // або
  // return a === b ? 1 : -1;
}

// 😒============================== 09 ===================================
/* Вкажіть значення за замовчуванням для параметрів функції greet, якщо вони 
  не були визначені або не були надані.
*/
// Solution via OR (||) operator:
function greet1(name, greeting) {
  name = name || "Guest";
  greeting = greeting || "Hello";
  console.log(`${greeting}, ${name}!`);
}
greet1(); // Output: Hello, Guest!
greet1("Eve"); // Output: Hello, Eve!

// Solution via assigning default values in the parameters:
function greet2(name = "Guest", greeting = "Hello") {
  console.log(`${greeting}, ${name}!`);
}
console.log(greet2()); // Output: Hello, Guest!
console.log(greet2("Frank")); // Output: Hello, Frank!
console.log(greet2("Grace", "Hi")); // Output: Hi, Grace!

// 😒============================== 10 ===================================
/* В нас є функція greet(), яка повертає дефолтне значення у разі, якщо не
   було отримано аргумент. Перепишіть її в іншому варіанті використавши оператори
   if..else та оператор "АБО" (||).
*/
// solution via if..else operators:
function greet3(name) {
  let displayName;
  if (name === null || name === undefined || name === "") {
    displayName = "Guest";
  } else {
    displayName = name;
  }
  console.log(`Hello, ${displayName}!`);
}
greet3("Alice"); // Output: Hello, Alice!
greet3(null); // Output: Hello, Guest!

// solution via ||-operator:
/* Ми можемо використовувати логічний оператор АБО для присвоєння значення за замовчуванням,
  якщо перший операнд має falsy значення (null, undefined, 0, "", false). */
function greet4(name) {
  let displayName = name || "Guest";
  console.log(`Hello, ${displayName}!`);
}

greet4("Ellis"); // Output: Hello, Ellis!
greet4(0); // Output: Hello, Guest!
greet4(""); // Output: Hello, Guest!

// 😒============================== 11 ===================================
/* Маємо масив цілих чисел. Напишіть функцію, яка на основі створеного
   масиву, буде відображаи цей масив в бінарному, восьмирічному та
   шістнадцятирічному виді. Виведіть ці масиви у консоль.
*/
let arr1 = [24, 42, 254, 320, 4, 17];

const convertToStrRadix = (number, radix) => number.toString(radix);
console.log(convertToStrRadix(6, 2)); // 110 - вірно, працює

let arrBinary = [...arr1].map(function (item, i, arr) {
  return convertToStrRadix(item, 2);
});

let arrX8 = [...arr1].map(function (item, i, arr) {
  return convertToStrRadix(item, 8);
});

let arrX16 = [...arr1].map(function (item, i, arr) {
  return convertToStrRadix(item, 16);
});

console.log(arrBinary); // ['11000', '101010', '11111110', '101000000', '100', '10001']
console.log(arrX8); // ['30', '52', '376', '500', '4', '21']
console.log(arrX16); // ['18', '2a', 'fe', '140', '4', '11']

// 😒============================== 12 ===================================
/* Маємо дві змінні для рядкових символів: params і body. Надайте їм
   такі значення, які будуть представляти собою список параметрів та тіло
   майбутньої функції. Потім створіть функцію, яка використовує цю інформацію,
   за допомогою Function Constructor (FC). Викличте цю функцію.
*/
const params = "a, b";
const body = "return a + b;";

const myFunction = new Function(params, body);
const result = myFunction(2, 3);

console.log(result); // 5

// 😒============================== 13 ===================================
/* Маємо масив arr. Використовуючи стрілкові функції створіть новий масив
   з елементів elem * elem, які меньше 100 та відсортуйте цей масив по
   збільшенню. Виведіть результат у консоль.
*/
const arr2 = [1, 8, 3, 5, 12, 7, 9, 11];

const squaredArray = arr2
  .map((elem) => elem * elem)
  .filter((elem) => elem < 100)
  .sort((a, b) => a - b);

console.log(squaredArray); // [1, 9, 25, 49, 64, 81]

// 😒============================== 14 ===================================
/* Будь ласка, поясніть, як працює функція callback, і наведіть декілька
   прикладів.
*/
// Answer:
/* Функція зворотного виклику (callback-функція) — це функція, яка передається
   як аргумент іншій функції та виконується після завершення певної операції.
   Нижче наведено перший приклад простої функції зворотного виклику, яка виводить
   повідомлення в консоль після виконання кількох операцій:
*/
function modifyArray(arr, callback) {
  arr.push(100);
  callback(arr); // тут передаємо змінну 'arr' як аргумент
}

const array1 = [1, 2, 3, 4, 5];
modifyArray(array1, function (arr) {
  // тут передаємо 'arr' як параметр в колбек функцію
  console.log("array has been modified: ", arr); // array has been modified: (6) [1, 2, 3, 4, 5, 100]
});

// Here is a second example to destinguish high order function and callback function
function add(a, b) {
  return a + b;
}
function divide(a, b) {
  return a / b;
}
function calculate(x, y, operation) {
  return operation(x, y);
}
console.log(calculate(40, 2, add)); // 42
console.log(calculate(40, 2, divide)); // 20

// 😒============================== 15 ===================================
/* Ми маємо рядок string як речення. Створіть функцію findVowels яка
   підрахує число голосних букв у цьому реченні.
*/
let string1 = "As sly as a FOX, as strong as an OX";

// Solution via uincludes() method and for..of loop:
const findVowels = (str) => {
  let count = 0;
  const vowels = ["a", "e", "i", "o", "u"];
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
};
console.log(findVowels(string1)); // 9

// 😒============================== 16 ===================================
/* Створіть функцію parts, яка отримує невідому кількість параметрів. Кожен
   параметр – це група слово-виразів (речення). Функція повинна вирізати з
   параметра підрядок, починаючи з символу двікрапки - (:) та закінчуватись
   символом крапка - (.) та повертає повертати масив з потрібних вирізаних
   підрядків. Приклад:
   param1 = "This is the first sentence. This is a sentence with a list of
             items: cherries, oranges, apples, bananas."
   param2 = "This is the second sentence. This is a sentence with a list of
             items: red, blue, yellow, black."
   result = ["cherries, oranges, apples, bananas", "red, blue, yellow, black"].
*/
const param1 =
  "This is the first sentence. This is a sentence with a list of items: cherries, oranges, apples, bananas.";
const param2 =
  "This is the second sentence. This is a sentence with a list of items: red, blue, yellow, black.";

// Solution via pseudo parameters 'arguments':
const parts1 = function () {
  const result = [];

  for (let i = 0; i < arguments.length; i++) {
    const param = arguments[i];
    const startIndex = param.indexOf(":") + 1; // взяти символ наступний після ':'
    const endIndex = param.indexOf(".", startIndex); // може закінчуватись як на '.' так і на ':'

    const substring = param.substring(startIndex, endIndex).trim(); // обрізаємо пробіли

    result.push(substring); // додаємо взятий підмасив до результату
  }

  return result;
};
console.log(parts1(param1, param2)); // ['cherries, oranges, apples, bananas', 'red, blue, yellow, black']

// Other solution via 'arguments'
const parts2 = function () {
  console.log(arguments); // ['...the first ..., bananas.', '...the second ..., black.', callee: ƒ, Symbol(Symbol.iterator): ƒ]
  console.log([...arguments]); // у виді масиву  ['This is the first... bananas.', 'This is the second... black.']
  // aбо
  console.log(Array.from(arguments)); // у виді масиву ['This is the first... bananas.', 'This is the second... black.']
  Array.prototype.forEach.call(arguments, (a) => console.log(a)); // у виді 2х окремих елементів кожен на власному рядку

  const res = [];

  // ітеруємо по елементам 'arguments'
  for (let a of arguments) {
    const tmp = a.split(": ")[1]; // масив елементів по роздільнику ': ' та берем вираз після ':'
    res.push(tmp.split(".")[0]); // масив елементів по роздільнику '.' та берем вираз до '.' і додаєм до новостворюваного масиву
  }
  console.log(res); // ['cherries, oranges, apples, bananas', 'red, blue, yellow, black']
};

parts2(param1, param2);

// 😒============================== 17 ===================================
/* Є масив fruits з елементами які повторяються. Потрібно дізнатись,
   скільки разів кожний елемент зустрічається у цьому масиві.
   Для цього створіть функцію countFruits яка буде повертати об'єкт
   у якого ключем буде елемент масиву, а його значенням - число
   повторень цього елементу в масиві.
*/
const fruits1 = ["kiwi", "apple", "kiwi", "orange", "kiwi", "apple"];
const fruits2 = ["plum", "pear", "peach", "peach", "peach", "plum", "peach"];

// Solution via forEach-method:
const countFruits1 = (arrList) => {
  const count = {}; // створюємо новий об'єкт для підрахунку

  // ітеруємо по кожному елементу масиву
  arrList.forEach((fruit) => {
    // якщо немає ще такого елемента/ключа в новому об'єкті count
    if (!count[fruit]) {
      count[fruit] = 1; // додаємо із присвоєнням йому значення 1
    } else {
      count[fruit]++; // якщо вже є такий елемент/ключ, значення збільшуєм на 1
    }
  });

  return count; // повертаєм новий об'єкт із встановленими значеннями
};
console.log(countFruits1(fruits1)); // {kiwi: 3, apple: 2, orange: 1}

// Solution via reduce-method:
/* Усередині методу reduce() акумулятор count ініціалізується як порожній
  об'єкт {}. Для кожного фрукта в масиві ми перевіряємо, чи існує ключ, що
  відповідає цьому фрукту, в об'єкті count. Якщо його немає (значення
  count[fruit] є хибним), ми встановлюємо його рівним 1. Якщо ж він уже існує,
  ми збільшуємо його значення на 1.
*/
const countFruits2 = (arrList) => {
  return arrList.reduce((count, fruit) => {
    count[fruit] = (count[fruit] || 0) + 1;
    return count;
  }, {});
};

console.log(countFruits2(fruits2)); // {plum: 2, pear: 1, peach: 4}

// 😒============================== 18 ===================================
/* Маємо масив з дублюючими елементами. Напишіть функцію findRepeatedEl яка
   буде шукати перший елемент, який дублюється. Потім замініть цей елемент
   і всі його копії на символ '*'. Виведіть отриманий масив у консоль.
*/
const duplicatedElArr = [
  "hp",
  "sony",
  "dell",
  "hp",
  "apple",
  "hp",
  "sony",
  "toshiba",
  "dell",
];

// Solution via for-loop and methods indexOf/lastIndexOf:
function findRepeatedEl(arr) {
  // ітеруємо по усіх елементах масиву починаючи з першого
  for (let i = 0; i < arr.length; i++) {
    // якщо один і той самий елемент існує і на інших позиціях, то повертаєм його
    if (arr.indexOf(arr[i]) !== arr.lastIndexOf(arr[i])) {
      return arr[i];
    }
  }
}
let repeatedEl = findRepeatedEl(duplicatedElArr); // визначаєм перший знайдений елемент що повторяється
console.log(repeatedEl); // hp

// для заміни знайденого першого елементу який повторяється на '*' ітеруємо по масиву
duplicatedElArr.forEach((item, index, array) => {
  // якщо елемент дорівнює знайденому першому елементу що повторяється
  if (item === repeatedEl) {
    array[index] = "*"; // присвоюєм йому значення '*'
  }
});
/* або можна зробити так:
for (let i = 0; i < duplicatedElArr.length; i++) {
  if (duplicatedElArr[i] === repeatedEl) {
    duplicatedElArr[i] = "*";
  }
} */

console.log(duplicatedElArr); // ['*', 'sony', 'dell', '*', 'apple', '*', 'sony', 'toshiba', 'dell']

// 😒============================== 19 ===================================
/* Створіть функцію find(testString, test), яка має повертати позицію підрядка
   test у рядку testString. Якщо другий параметр пропущено, використовуйте
   значення за замовчуванням test = testString. Для рішення використайте
   функційний вираз (Function Definition Expression — FDE). Зауважте, ще треба
   перевірити чи аргументи є рядками а не іншим типом. Тестові дані:
    testString = 'abc', test = 'b', результат = 1
    testString = 'abc', результат = 0
    testString = 'abc', test = 'd', результат = -1
    testString = 'abc', test = 'a', результат = 0
    testString = 123, test = '2', результат = "First argument must be a string"
*/
// Solution via .indexOf():
// Function Definition Expression (FDE) - тобто функція, писвоєна змінній
const find1 = function (testString, test = testString) {
  // Переконаймося, що обидва параметри — рядки
  if (typeof testString !== "string") {
    throw new TypeError("First argument must be a string");
  }
  if (typeof test !== "string") {
    throw new TypeError("Second argument must be a string");
  }
  // Використовуємо indexOf для пошуку позиції підрядка
  return testString.indexOf(test);
};
console.log(find1("abc", "b")); // 1
console.log(find1("abc")); // 0  (бо test = testString, тобто 'abc' у 'abc' → позиція 0)
// Приклад некоректного виклику
try {
  console.log(find1(123, "2")); // Викине помилку
} catch (e) {
  console.error(e.message); // "First argument must be a string"
}

// Solution via for-loop and .slice():
const find2 = function (testString, test = testString) {
  if (typeof testString !== "string" || typeof test !== "string") {
    throw new TypeError("Arguments must be strings");
  }

  for (let i = 0; i <= testString.length - test.length; i++) {
    /* умова i <= testString.length - test.length: Це гарантує, що ми
     не вийдемо за межі рядка. Наприклад, якщо testString = "abc" і
     test = "bc", то: testString.length = 3 test.length = 2 може бути
     максимум 1 (бо 3-2= 1), і тоді slice(1, 3) дає "bc".*/
    if (testString.slice(i, i + test.length) === test) {
      /* Де i — індекс, з якого ми починаємо перевірку.
        testString.slice(i, i + test.length) — вирізає підрядок довжиною
        test.length, починаючи з позиції i. Якщо цей підрядок збігається
        з test, ми повертаємо індекс i. */
      return i;
    }
  }
  return -1;
};
console.log(find2("abc", "d")); // -1
console.log(find2("abc", "a")); // 0

// Solution via .includes() and .indexOf():
const find3 = function (testString, test = testString) {
  if (typeof testString !== "string" || typeof test !== "string") {
    throw new TypeError("Arguments must be strings");
  }

  if (!testString.includes(test)) {
    return -1;
  }
  return testString.indexOf(test);
};
console.log(find3("manifest", "p")); // -1
console.log(find3("manifest", "f")); // 4
try {
  console.log(find3("manifest", 2)); // Викине помилку
} catch (e) {
  console.error(e.message); // "Arguments must be strings"
}

// 😒============================== 20 ===================================
/* Створіть функцію str(), яка приймає один параметр рядкового типу і виводить
   у консоль 'String is non empty', якщо параметр - непустий рядок і 'String
   is empty', якщо параметр - пустий рядок.
   Потім створіть функцію str.isNonEmptyStr() як властивість функції str. Ця
   функція повинна приймати один параметр та повертати true, якщо параметр
   непустий рядок, інакше false. Використайте цю функцію в операторі if основної
   функції str().
*/
// Solution vis Function Definition Expression (FDE):
const str = function (string) {
  // Використовуємо допоміжну функцію як властивість
  if (str.isNonEmptyStr(string)) {
    console.log("String is non empty");
  } else {
    console.log("String is empty");
  }
};

// Додаємо метод як властивість функції str
str.isNonEmptyStr = function (value) {
  return typeof value === "string" && value.length > 0; // перевіряємо: довжину
};
/* або для метода можна і так:
   str.isNonEmptyStr = function(value) {
    return (typeof value === 'string' && value !== ''); // перевіряємо: рядок не порожній
   };
*/
str("Hello"); // String is non empty бо довжина рядка дорівнює 5
str(123); // String is empty бо 123 - це число
str(""); // String is empty бо довжина рядка дорівнює 0
str(" "); // String is non empty бо аргумент " " — це рядок, який містить один пробіл довжина рядка дорівнює 1
/* Технічно " " не є порожнім рядком, але з точки зору користувача він може
   виглядати як "нічого". Якщо потрібно, щоб рядок із пробілами теж рахувався
   як порожній, треба додати метод .trim() як от:
   ... return typeof value === "string" && value.trim().length > 0;
   або
   ... return (typeof value === 'string' && value.trim() !== '');
*/

// 😒============================== 21 ===================================
/* Створіть функцію toConsole з одним параметром. Функція повинна виводити
   значення параметра в консолі.
   Створіть функцію toAlert з одним параметром. Функція повинна виводити
   значення параметра за допомогою alert.
   Створіть функцію splitToWords, яка приймає два параметри: msg та callback.
   Функція повинна розділити значення параметра msg на слова та використовувати
   callback для відображення цих слів. Якщо другий параметр пропущено, функція
   повинна повернути масив слів.
*/
// Solution via function definitions:
/* Це класичний приклад використання callback‑ів для гнучкої обробки даних.
   Ці toConsole і toAlert — прості функції для різних способів виводу. А
   splitToWords приймає рядок і callback. Якщо callback є — викликає його для
   кожного слова. Якщо немає — повертає масив. Отже, рішенням буде:   
*/
// Функція, яка виводить значення в консоль
function toConsole1(value) {
  console.log(value);
}

// Функція, яка показує значення через alert
function toAlert1(value) {
  alert(value);
}

// Основна функція splitToWords
function splitToWords1(msg, callback) {
  // Розбиваємо рядок на масив слів
  const words = msg.split(" ");

  // Якщо передано callback → викликаємо його для кожного слова
  if (typeof callback === "function") {
    for (let word of words) {
      callback(word);
    }
  } else {
    // Якщо callback не передано → повертаємо масив слів
    return words;
  }
}
/* Можна функцію splitToWords зробити і так:
   function splitToWords(msg, callback = null) {
   	const words = msg.split(' ');
   	if (callback) {
   		words.forEach(callback);
   	} else {
   		return words;
   	}
   }
*/

splitToWords1("My very long text msg", toConsole1);
// My
// very
// long
// text
// msg
// splitToWords1("My very long text msg", toAlert1); // Показує alert для кожного слова
console.log(splitToWords1("My very long text msg")); // ['My', 'very', 'long', 'text', 'msg']

// Solution via arrow function:
/* Стрілкові функції роблять код більш компактним і сучасним. Логіка залишилася
   та сама: якщо є callback → викликаємо його для кожного слова, якщо немає →
   повертаємо масив.
*/
// Стрілкова функція для виводу в консоль
const toConsole2 = (value) => console.log(value);

// Стрілкова функція для виводу через alert
const toAlert2 = (value) => alert(value);

// Основна функція splitToWords
const splitToWords2 = (msg, callback) => {
  const words = msg.split(" ");
  return typeof callback === "function"
    ? words.forEach((word) => callback(word))
    : words;
};
splitToWords2("I ride the horse", toConsole2);
// I
// ride
// the
// horse
// splitToWords2("I ride the horse", toAlert2); // Показує alert для кожного слова
console.log(splitToWords2("I ride the horse")); // ['I', 'ride', 'the', 'horse']

// 😒============================== 22 ===================================
/* Створіть функцію moveZeros, яка приймає масив як аргумент і переміщує
   yсі нулі в його кінець. Так, якщо вхідні дані: [0, 1, 0, 4, 12]; то на
   виході отримаємо такий результат: [1, 4, 12, 0, 0];
*/
// Solution via for-loop and while-loop:
/* Ітеруємо по масиву і спочатку робимо запис в результуючий масив непорожні
   елементи, а потім доповнюємо його нулями, ось так:
*/
function moveZeros1(arr) {
  let result = []; // створюємо результуючий масив

  // додаємо всі ненульові елементи
  for (let num of arr) {
    if (num !== 0) {
      result.push(num);
    }
  }

  // додаємо стільки нулів, скільки було в масиві
  while (result.length < arr.length) {
    result.push(0);
  }

  return result;
}
console.log(moveZeros1([0, 1, 0, 4, 12])); // [1, 4, 12, 0, 0]

// Solution via .filter() and .concat():
/* Такий варіант рішення передбачає також створення нового масиву, який
   формується через фільтрацію ненульових елементів до яких додають
   нульові. Ось так:
*/
function moveZeros2(arr) {
  const nonZeros = arr.filter((x) => x !== 0);
  const zeros = arr.filter((x) => x === 0);
  return nonZeros.concat(zeros);
}
console.log(moveZeros2([8, 17, 0, 22, 42, 0, 2, 0])); // [8, 17, 22, 42, 2, 0, 0, 0]

// Solution via in-place arrey change:
// тут змінюємо масив на місці без необхідності створювати новий масив
function moveZeros3(arr) {
  // Створюємо змінну, яка показує позицію для вставки ненульових елементів
  let insertPos = 0;

  // Проходимо по всіх елементах масиву
  for (let i = 0; i < arr.length; i++) {
    // Якщо елемент не дорівнює нулю
    if (arr[i] !== 0) {
      arr[insertPos] = arr[i]; // Записуємо його на позицію insertPos
      insertPos++; // Збільшуємо insertPos, щоб наступний ненульовий елемент вставити далі
    }
  }

  // Після проходу всі ненульові елементи вже на початку масиву
  // Тепер заповнюємо решту позицій нулями
  while (insertPos < arr.length) {
    arr[insertPos] = 0; // вставляємо нуль
    insertPos++; // рухаємося до наступної позиції
  }

  // Повертаємо вже змінений масив
  return arr;
}
console.log(moveZeros3([24, 0, 14, 0, 11, 0, 42, 0, 56])); // [24, 14, 11, 42, 56, 0, 0, 0, 0]

// Solution via .reduce():
function moveZeros4(arr) {
  const { nonZeros, zeros } = arr.reduce(
    (acc, curr) => {
      if (curr === 0) {
        // Якщо елемент дорівнює нулю → додаємо його в кінець масиву нулів
        acc.zeros.push(curr);
      } else {
        // Якщо елемент ненульовий → додаємо його в масив результатів
        acc.nonZeros.push(curr);
      }
      return acc;
    },
    { nonZeros: [], zeros: [] }, // Початкове значення акумулятора
  );
  // aле щоб отримати фінальний масив, треба об’єднати дві частини:
  return [...nonZeros, ...zeros]; // об’єднуємо ненулі та нулі
}
console.log(moveZeros4([0, 44, 18, 42, 0])); // [44, 18, 42, 0, 0]

// ось найкращий варіант через .reduce():
function moveZeros5(arr) {
  return arr
    .reduce((acc, curr) => (curr === 0 ? [...acc, curr] : [curr, ...acc]), [])
    .reverse();
}
console.log(moveZeros5([1, 0, 0, 2, 0, 0, 3, 0, 0])); // [1, 2, 3, 0, 0, 0, 0, 0, 0]

// 😒============================== 23 ===================================
/* Залишкові параметри: збір Arguments. В нас є функція sumAll яка збирає
   невизначену кількість аргументів у масив та підсумовує їх. Потрібно
   оптимізувати рішення з використанням синтаксису ES6.
*/
function sumAll1() {
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  return total;
}
sumAll1(1, 2, 3, 4); // 10

// Solution via rest parameters and array method reduce:
/* Для кращої читабельності ми можемо використовувати цикл for..of та
   rest-параметри із синтаксису ES6, ось так:
    function sumAll(...numbers) {
      let total = 0;
      for (let num of numbers) {
        total += num; // додати кожне число до змінної total
      }
      return total;
    }
  але краще взяти rest-параметри та метод reduce, які є ефективнішими й
  більш лаконічнішими, ось так:
*/
function sumAll2(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sumAll2(1, 2, 3, 4, 5)); // 15

/* А можна додати аргумент за замовчуванням, щоб функція працювала навіть
   тоді, коли аргументи не передаються, ось так:
*/
function sumAll3(...numbers) {
  return numbers.length === 0
    ? 0
    : numbers.reduce((total, num) => total + num, 0);
}
console.log(sumAll3()); // 0
console.log(sumAll3(10, 20, 30)); // 60

// 😒============================== 24 ===================================
/* Function as a Result: Створіть функцію copyright, яка має повертати іншу
   функцію з одним параметром. Ця повернута функція повинна додавати символ
   © ('\u00A9') перед своїм параметром і повертати результат. Оголосіть
   символ © ('\u00A9') всередині функції `copyright`.
   Тестові дані: copyright()('EPAM') ); результат —> © EPAM
   А як буде виглядати рішення коли символ копірайту буде передаватись як
   аргумент?
*/
// Solution:
function copyright() {
  const copysign = "\u00A9"; // задали в змінній символ ©

  return function (word) {
    return `${copysign} ${word}`;
  };
}
console.log(copyright()("EPAM")); // © EPAM

// якщо символ передається як аргумент, то функція виглядає так:
const copyright2 = (copysign) => {
  return (word) => `${copysign} ${word}`;
};
console.log(copyright2("\u00A9")("EPAM"));
console.log(copyright2("!")("EPAM"));

// 😒============================== 25 ===================================
/* Тут покажемо дію функції як метод об’єкта. Отже:
   1. Cтворіть літерал об’єкта employee з наступними властивостями:
   name: 'Modest', work – функція, яка виводить у консоль
   повідомлення "I am Modest. I am working..."
   2. Покажіть як викликати метод work цього об’єкту.
   3. Покажіть як викликати метод work цього об’єкту, але з контекстом іншого
     об’єкта person, який має властивість name: 'Boris'. Попередньо створіть
     об’єкт person.
*/
// Solution:
const employee = {
  name: "Modest",
  work: function () {
    console.log(`I am ${this.name}. I am working...`);
  },
};
// виклик методу work об’єкта employee
employee.work(); // Output: "I am Modest. I am working..."

const person = {
  name: "Boris",
};
// змінюємо прототипний ланцюг:
Object.setPrototypeOf(person, employee);
person.work(); // Output: "I am Boris. I am working..."
// via method call/apply
employee.work.call(person); // Output: "I am Boris. I am working..."

// 😒============================== 26 ===================================
/* Напишіть функцію findMin, яка приймає масив цілих чисел і повертає
   мінімальне число.
*/
// Solution via Math.min() and spread operator:
/* Функція Math.min() приймає список аргументів, а не масив. Тому потрібно
спочатку конвертувати в список, а для цього використовуємо spread operator (...)
для розпакування масиву в список аргументів. */
function findMin1(arr) {
  return Math.min(...arr);
  // або так: return arr.length === 0 ? undefined : Math.min(...arr);
}
console.log(findMin1([3, 5, 1, 8, -2, 7])); // -2
/* Такий підхід хоч і короткий, але може викликати проблеми з дуже великими 
масивами через розгортку. */

// Solution via for-loop:
function findMin2(arr) {
  if (arr.length === 0) return undefined; // або null, або throw — залежить від вимог
  /* або можна так:
       if (!Array.isArray(arr) || arr.length === 0) return undefined;
       Деякі API зазвичай повертають `null` або генерують помилку, якщо вхідні дані
       відсутні. Оберіть варіант, що відповідає цільовій платформі або вимогам тестів:
       - Повертати `undefined` — типовий підхід для позначення відсутності результату.
       - Повертати `null` — явне позначення відсутності значення.
       - Генерувати помилку — якщо відсутність вхідних даних вважається неприпустимою.
  */
  let min = arr[0]; // ініціалізуємо мінімальне значення першим елементом масиву

  // ітеруємо по масиву, починаючи з другого елемента
  for (let i = 1; i < arr.length; i++) {
    // якщо поточний елемент менший за мінімальне значення
    if (arr[i] < min) {
      min = arr[i]; // оновлюємо мінімальне значення
    }
  }

  return min; // повертаємо знайдене мінімальне значення
}
console.log(findMin2([55, 4, 20, 11, 15, 24, 74])); // 4
console.log(findMin2([])); // undefined

// Solution via .reduce():
function findMin3(arr) {
  if (arr.length === 0) return undefined;
  return arr.reduce((min, current) => (current < min ? current : min), arr[0]);
}
console.log(findMin3([-27, -32, -42, -5, -8, -12])); // -42

// Solution via .sort():
function findMin4(arr) {
  if (arr.length === 0) return undefined;
  return arr.slice().sort((a, b) => a - b)[0]; // сортуємо копію масиву та беремо перший елемент
}
console.log(findMin4([30, 50, 10, 20, 60])); // 10

// 😒============================== 27 ===================================
/* Напишіть функцію lens, яка приймає масив рядків і повертає масив цілих
   чисел, де кожен елемент — це довжина рядка, що відповідає тому самому
   індексу у вхідному масиві.  Приклади:
      lens(['How', 'is', 'it', 'you'])  ->  [3, 2, 2, 3]
      lens(['first', 'second', 'third', '4'])  ->  [5, 6, 5, 1]
*/
// Solution via .map() and string conversion:
function lens(strs) {
  if (!Array.isArray(strs)) return []; // перевірка на масив, якщо не масив — повертаємо порожній масив
  return strs.map((str) => String(str).length); // перетворюємо кожен елемент у рядок і беремо його довжину
}
console.log(lens(["How", "is", "it", "you"])); // [3, 2, 2, 3]
console.log(lens(["first", "second", "third", "4"])); // [5, 6, 5, 1]

// Solution via .map() with type checking:
function lensTypeSafe(arr) {
  if (!Array.isArray(arr)) return []; // перевірка на масив, якщо не масив — повертаємо порожній масив

  // ітеруємо по масиву та перевіряємо тип кожного елемента
  return arr.map((str) => (typeof str === "string" ? str.length : undefined));
}
console.log(lensTypeSafe(["It", "is", "a", "test"])); // [2, 2, 1, 4]
console.log(lensTypeSafe([1, 2, 3, 4])); // [undefined, undefined, undefined, undefined]

// Solution via for-loop and .push():
function lensForLoop(arr) {
  if (!Array.isArray(arr)) return []; // перевірка на масив, якщо не масив — повертаємо порожній масив

  const result = []; // створюємо порожній масив для збереження довжин рядків
  // ітеруємо по кожному елементу вхідного масиву
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === "string") result.push(arr[i].length);
  }

  return result; // повертаємо масив довжин рядків
}
console.log(lensForLoop(["Hello", "Word!"])); // [5, 5]
console.log(lensForLoop([])); // []

// 😒============================== 28 ===================================
/* Напишіть функцію capitalize, яка приймає рядок з малих літер, робить
   першу літеру кожного слова великою та виводить результат.
*/
function capitalize(str) {
  let words = str.split(" "); // розбиваємо рядок на масив слів

  // ітеруємо по кожному слову та робимо першу літеру великою
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }

  return words.join(" "); // об'єднуємо масив слів назад у рядок
}
console.log(capitalize("this is a test sentence")); // "This Is A Test Sentence"

// 😒============================== 29 ===================================
/* Напишіть функцію removeAt, яка приймає рядок s та ціле число "i" та
   повертає рядок без символу, що знаходиться за індексом, відповідним цьому
   числу.
*/
// Solution via .slice() method:
function removeAt1(s, i) {
  // якщо індекс поза межами рядка — повертаємо оригінал
  if (i < 0 || i >= s.length) {
    return s;
  }
  // беремо частину до індексу + частину після індексу
  return s.slice(0, i) + s.slice(i + 1);
}
console.log(removeAt1("The best thing", 8)); // "The bestthing"

// Solution via .substring() method:
function removeAt2(s, i) {
  if (i < 0 || i >= s.length) {
    return s;
  }
  return s.substring(0, i) + s.substring(i + 1);
}
console.log(removeAt2("Bob", 1)); // "Bb"

/* Різниця між .slice() і .substring():
   .slice(start, end) приймає від’ємні індекси (рахує від кінця).
   .substring(start, end) завжди трактує від’ємні індекси як 0 і автоматично
    міняє місцями start та end, якщо start > end.  */

// 😒============================== ?? ===================================
/* Напишіть функцію mulWord, яка приймає рядок s та ціле число n і 
   повертає цей рядок n разів, розділяючи їх пробілами.
*/
// Solution via .repeat() method:
function mulWord1(s, n) {
  if (n <= 0) {
    return "";
  }
  // повторюємо слово + пробіл n разів
  let repeated = (s + " ").repeat(n);
  // прибираємо останній пробіл
  return repeated.trim();
}
console.log(mulWord1("Touareg", 3)); // "Touareg Touareg Touareg"

// Solution via for-loop:
function mulWord2(s, n) {
  if (n <= 0) {
    return "";
  }

  let result = "";
  for (let i = 0; i < n; i++) {
    result += s + " ";
  }
  return result.trim(); // прибираємо останній пробіл
}
console.log(mulWord2("Morpheus", 4)); // "Morpheus Morpheus Morpheus Morpheus"

// Solution via Array.from() and .join():
function mulWord3(s, n) {
  if (n <= 0) {
    return "";
  }
  return Array.from({ length: n }, () => s).join(" ");
}
console.log(mulWord3("Hello", 2)); // "Hello Hello"

// Solution via Array.fill() and .join():
function mulWord4(s, n) {
  if (n <= 0) {
    return "";
  }
  // створюємо масив із n елементів, кожен = s
  let words = Array(n).fill(s);
  // з'єднуємо пробілом
  return words.join(" ");
}
console.log(mulWord4("six", 5)); // "six six six six six"

// 😒============================== ?? ===================================
/* Напишіть функцію isPrime, яка приймає ціле число num і повертає true,
   якщо num — просте число, в іншому разі — false.
*/
// Solution via iterative approach1:
/* Просте число — це таке число, яке має лише два дільники: 1 i саме себе.
   І все. Якщо знайдеться будь‑який інший дільник, то число вже не просте.
   Бо будь‑яке складене число можна розкласти на добуток простих.
   Приклади:
   2 → просте (ділиться тільки на 1 і 2).
   3 → просте (тільки на 1 і 3).
   4 → не просте (бо ділиться на 2).
   5 → просте (тільки на 1 і 5).
   9 → не просте (бо ділиться на 3).
   Отже, щоб перевірити, чи є число простим, достатньо перевірити, чи ділиться
   воно на будь-яке число від 2 до num - 1. Якщо знайдено хоча б один дільник
   то число не просте. Якщо жодного не знайдено → просте. 
   Логіка рішення може бути такою:
   1. Якщо num <= 1 → не просте.
   2. Якщо num === 2 → просте.
   3. Перевіряємо всі можливі дільники від 2 до num - 1.
   4. Якщо знайдено хоча б один дільник → число не просте.
   5. Якщо жодного не знайдено → просте.
   Такий варіант має складність O(n).
*/
function isPrime1(num) {
  if (num <= 1) return false; // 0 і 1 не прості
  if (num === 2) return true; // 2 — просте

  // перевіряємо всі числа від 2 до num-1
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false; // знайшли дільник → не просте
    }
  }

  return true; // жодного дільника → просте
}
console.log(isPrime1(7)); // true
console.log(isPrime1(10)); // false

// Solution via перевірку лише до квадратного кореня числа:
// Логіка: Якщо число не просте, то воно має дільник, який не перевищує квадратного кореня з цього числа.
function isPrime2(num) {
  if (num <= 1) return false; // 0 і 1 не прості
  if (num === 2) return true; // 2 — просте
  if (num % 2 === 0) return false; // парні > 2 не прості

  // перевіряємо лише непарні дільники до √num
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }

  return true;
}
console.log(isPrime2(17)); // true
console.log(isPrime2(15)); // false

// 😒============================== ?? ===================================
/* Напишіть функцію alternate, яка приймає два масиви цілих чисел і повертає
   масив, що є результатом їхнього чергування. Приклад:
   `alternate([1, 2, 3], [4, 5, 6])` -> `[1, 4, 2, 5, 3, 6]`
   Вважайте, що масиви мають однакову довжину.
*/
// Solution via for-loop:
/* Ми маємо два масиви однакової довжини. Потрібно пройти їх паралельно й по
   черзі додавати елементи з першого та другого масиву. */
function alternate1(a1, a2) {
  let result = []; // створюємо порожній масив для результату

  // проходимо по індексах
  for (let i = 0; i < a1.length; i++) {
    result.push(a1[i]); // додаємо елемент з першого масиву
    result.push(a2[i]); // додаємо елемент з другого масиву
  }

  return result;
}
console.log(alternate1([1, 2, 3], [4, 5, 6])); // [1, 4, 2, 5, 3, 6]

// Solution via .flatMap():
/* flatMap дозволяє створити новий масив, де кожен елемент з a1
   розгортається у два елементи: сам елемент і відповідний елемент
   з a2. Для кожного індексу "i" ми повертаємо масив [val, a2[index]]
*/
function alternate2(a1, a2) {
  return a1.flatMap((value, index) => [value, a2[index]]);
}
console.log(alternate2([1, 3, 5], [2, 4, 6])); // [1, 2, 3, 4, 5, 6]

// Solution via .reduce():
/* Метод проходить по масиву a1, використовуючи acc як акумулятор і
   на кожному кроці додає елемент з a1 та відповідний з a2 при цьому
   початкове значення акумулятора — порожній масив [].
*/
function alternate3(a1, a2) {
  return a1.reduce((acc, val, i) => {
    acc.push(val); // додаємо елемент з першого масиву
    acc.push(a2[i]); // додаємо відповідний елемент з другого масиву
    return acc; // повертаємо акумулятор для наступної ітерації
  }, []);
}
console.log(alternate3([4, 6], [5, 7])); // [4, 5, 6, 7]

// 😒============================== ?? ===================================
/* Напишіть функцію з назвою `rotate`, яка приймає масив цілих чисел і
   повертає масив, зсунутий праворуч.  Приклади:
    rotate([1, 2, 3])  ->  [3, 1, 2]
    rotate([3, 1, 2])  ->  [2, 3, 1]
*/
// Solution via destructuring and spread operator:
/* Ідея така:
   1. Перевірити чи масив не порожній. Якщо так, повернути порожній масив.
   2. Взяти останній елемент масиву.
   3. Поставити його на початок.
   4. Додати решту елементів після нього.
*/
function rotate1(arr) {
  if (arr.length === 0) return []; // якщо масив порожній, повертаємо порожній масив

  const last = arr[arr.length - 1]; // беремо останній елемент

  // берем решта елементів без останнього
  const rest = arr.slice(0, arr.length - 1);

  return [last, ...rest]; // формуємо новий масив
}
console.log(rotate1([1, 2, 3])); // [3, 1, 2]

// Solution via .at() and .slice():
function rotate2(arr) {
  return arr.length ? [arr.at(-1), ...arr.slice(0, -1)] : [];
  // або так: return arr.length ? [arr[arr.length - 1], ...arr.slice(0, -1)] : [];
}
console.log(rotate2([2, 1, 2, 3])); // [3, 2, 1, 2]

// Solution via .slice() and .concat():
function rotate3(arr) {
  if (arr.length === 0) return arr; // якщо масив порожній, повертаємо його

  // Не змінюємо оригінальний масив (створюється новий).
  return arr.slice(-1).concat(arr.slice(0, -1)); // беремо останній елемент і додаємо до нього решта елементів
}
console.log(rotate3([12, 13, 14])); // [14, 12, 13]

// Solution via .pop() and .unshift():
/* Цей підхід змінює оригінальний масив - змінює масив прямо на місці (in-place). */
function rotate4(arr) {
  if (arr.length === 0) return arr; // якщо масив порожній, повертаємо його

  let lastElement = arr.pop(); // видаляємо останній елемент

  arr.unshift(lastElement); // додаємо його на початок

  return arr;
}
console.log(rotate4([5, 7, 9])); // [9, 5, 7]

// 😒============================== ?? ===================================
/* Напишіть функцію convert, яка приймає число і повертає масив цілих чисел,
   що представляють це число.  Приклади:
    convert(123)  -> [1, 2, 3]
    convert(91)  ->  [9, 1]
  Вважайте, що вхідні дані — це лише додатні цілі числа.
*/
// Soltution via String conversion and .split():
/* Ідея рішення:
    Маємо число n.
    Перетворюємо його на рядок, щоб отримати окремі цифри.
    Розбиваємо рядок на масив символів.
    Перетворюємо кожен символ назад у число.
  */
function convert(num) {
  // перетворюємо число на рядок, розбиваємо на символи,
  // і перетворюємо кожен символ назад на число
  return String(num).split("").map(Number);
}
console.log(convert(123)); // [1, 2, 3]
console.log(convert(91)); // [9, 1]

// Solution via while loop and modulo:
/* Ідея:
   - Використовуємо оператор % (залишок від ділення) для отримання останньої цифри.
   - Використовуємо Math.floor(n / 10) для відсікання останньої цифри.
   - Повторюємо, поки число не стане 0.
   - Оскільки цифри виходять у зворотному порядку, наприкінці робимо reverse().
   Перевага цього підходу — він працює напряму з числами, без проміжного рядка.
   Це гарна практика для задач, де перетворення в рядок заборонене.
*/
function convert2(num) {
  const result = []; // створюємо порожній масив для збереження цифр

  // поки число більше 0
  while (num > 0) {
    result.push(num % 10); // додаємо останню цифру
    // можна взяти останню цифру і одразу дoдати її на початок масиву
    // типу result.unshift(num % 10);
    num = Math.floor(num / 10); // видаляємо останню цифру числа
  }

  return result.reverse(); // перевертаємо, щоб отримати правильний порядок
}
console.log(convert2(29)); // [2, 9]

// 😒============================== ?? ===================================
/* Напишіть функцію sortString, яка приймає слово (рядок) і повертає це
   слово з літерами, відсортованими в алфавітному порядку. Приклад:
     sort('hello')  ->  ehllo
*/
// Solution via .split(), .sort(), .join():
function sortString(str) {
  // розбиваємо рядок на масив символів, сортуємо його, і з'єднуємо назад у рядок
  return str.split("").sort().join("");

  // можна і так: return [...str].sort().join("");
  // або так: return Array.from(str).sort().join("");
}
console.log(sortString("hello")); // "ehllo"

// Solution via .localeCompare() for proper alphabetical sorting:
function sortString2(str) {
  return str
    .split("")
    .sort((a, b) => a.localeCompare(b))
    .join("");
}
console.log(sortString2("phoenix")); // "ehinoxp"
/* localeCompare враховує локаль і регістр, тому сортування буде коректним 
   навіть для літер із діакритикою (наприклад, українських). Також можна
   додати параметри: a.localeCompare(b, 'uk', { sensitivity: 'base' }) — щоб
   ігнорувати регістр.
*/

// Solution via charCodeAt() for numeric sorting of characters:
function sortString(s) {
  return s
    .split("") // розбиваємо рядок на символи
    .map((ch) => ch.charCodeAt(0)) // перетворюємо кожен символ у його код
    .sort((a, b) => a - b) // сортуємо числові коди
    .map((code) => String.fromCharCode(code)) // повертаємо символи назад
    .join(""); // з’єднуємо у рядок
}

// 😒============================== ?? ===================================
/* Максимальна частота появи. Напишіть функцію occurMax, яка приймає масив
   цілих чисел і повертає те ціле число, що зустрічається найчастіше! Якщо
   є кілька чисел із максимальною частотою появи, поверніть перше з них.
*/
// Solution via frequency map1:
/* Алгоритм
   1. Створюємо об’єкт (мапу) для підрахунку кількості кожного числа.
   2. Ітеруємо масив зліва направо.
      - Збільшуємо лічильник для кожного елемента.
      - Відстежуємо maxCount і result.
   3. Якщо новий елемент має більшу кількість → оновлюємо результат.
   4. Якщо кількість лише дорівнює максимуму → залишаємо попередній (бо він був раніше).
*/
function occurMax1(arr) {
  let counts = {}; // об'єкт для підрахунку частоти
  let maxCount = 0; // змінна для максимальної частоти
  let result = arr[0]; // масив непорожній

  // ітеруємо по кожному числу в масиві
  for (let num of arr) {
    // якщо вже є → збільшуємо, інакше ставимо 1
    counts[num] = (counts[num] || 0) + 1;

    // якщо новий максимум → оновлюємо
    if (counts[num] > maxCount) {
      maxCount = counts[num];
      result = num;
    }
    // якщо counts[num] == maxCount → нічого не змінюємо
  }

  return result;
}
console.log(occurMax1([4, 5, 4, 7, 5])); // 4

// Solution via frequency map2:
function occurMax2(arr) {
  const frequency = {}; // об'єкт для підрахунку частоти

  // підрахунок частоти кожного елемента
  for (const num of arr) {
    // якщо num вже є в об'єкті, збільшуємо на 1, інакше ініціалізуємо як 1
    frequency[num] = (frequency[num] || 0) + 1;
  }

  // знаходження елемента з максимальною частотою
  let maxFreq = 0; // змінна для збереження максимальної частоти
  let result = null; // змінна для збереження числа з максимальною частотою

  // ітеруємо по об'єкту частот
  for (const [num, freq] of Object.entries(frequency)) {
    // якщо поточна частота більша за maxFreq, оновлюємо maxFreq і result
    if (freq > maxFreq) {
      maxFreq = freq; // оновлюємо максимальну частоту
      result = Number(num); // зберігаємо число з максимальною частотою (перетворюємо ключ у число)
    }
  }

  return result; // повертаємо число з максимальною частотою
}
console.log(occurMax2([1, 2, 3, 2, 4, 2, 5])); // 2

// Solution via .reduce():
function occurMax(a) {
  let counts = {}; // об'єкт для підрахунку частоти

  // підрахунок частоти та знаходження числа з максимальною частотою
  return a.reduce((result, num) => {
    counts[num] = (counts[num] || 0) + 1;

    // якщо новий максимум → оновлюємо результат
    if (counts[num] > counts[result]) {
      return num;
    }
    // якщо рівність → залишаємо попередній (бо він був раніше)
    return result;
  }, a[0]);
}
console.log(occurMax2([23, 22, 28, 26, 22, 23, 22])); // 22

// Task 16. Memoization
// RU: Создать функцию fiboMemo для вычисления чисел Фибоначчи по формуле
//     F0 = 0, F1 = 1, Fn = Fn-1 + Fn-2. Функция должна хранить те значения,
//     которые она уже вычисляла. Используя методы console.time(), console.timeEnd()
//     определите время вычисления функции fibo и функции fiboMemo.
// EN: Create a function fiboMemo for calculating Fibonacci numbers according to the formula
//     F0 = 0, F1 = 1, Fn = Fn-1 + Fn-2. The function should store the values computed earlier.
//     Using methods console.time(), console.timeEnd() calculate the time for function fibo
//     and fiboMemo.

// const fiboMemo = (function () {
// 	const memo = [0, 1];
// 	const fibo = function fibo_(n) {
// 		let result = memo[n];
// 		if (typeof result !== 'number') {
// 			result = fibo_(n - 1) + fibo_(n - 2);
// 			memo[n] = result;
// 		}
// 		return result;
// 	};
// 	return fibo;
// })();

// console.time('non-memo');

// for (let i = 0; i <= 20; i++) {
// 	console.log(fibo(i));
// }

// console.timeEnd('non-memo');

// console.time('memo');

// for (let i = 0; i <= 20; i++) {
// 	console.log(fiboMemo(i));
// }

// console.timeEnd('memo');

// ===========================Task tag-func===================================
// UA: Що собою представляє тег-функція у JavaScript? Поястніть як працює
//     тег-функція для цього створіть тег-функцію myTag, яка виводить у
//     консоль відформатований слово-вираз у шаблоні 'My name is MODEST
//     and I am 42 years old.' у якому ім'я трансформовано у верхній регістр.
// EN: Create a currency tag function that forms numbers up to two decimal digits.

/* У JavaScript тег-функція — це функція, пов’язана з шаблонами літералів. 
  Шаблон літералів — це спосіб визначення рядкових літералів із більш гнучким
  і потужним синтаксисом. Тег-функція — це функція JavaScript, яку можна 
  використовувати для обробки вмісту шаблону літералів. 

  Тег-функція працює наступним чином:
  - cпочатку потрібно визначити функцію, яка буде тег-функцією. Ця функція 
  приймає два аргументи: масив літералів (часто називають str) і довільну
  кількість значень (називають values);
  - коли використовується тег-функція з шаблоном літералів, потрібно розмістити
  назву тег-функції перед шаблоном літералів за допомогою зворотніх лапок (``);
  - всередині тег-функція надає доступ до масиву літералів та інтерпольованих значень;
  - далі можна маніпулювати або обробляти рядки та значення і за потреби повертати
   відформатований або змінений рядок;
  */

// function myTag(strings, ...values) {
// 	// strings is an array of string literals
// 	// values is an array of interpolated values
// 	let result = '';
// 	for (let i = 0; i < strings.length; i++) {
// 		result += strings[i];
// 		if (i < values.length) {
// 			// check if the value is a string before using .toUpperCase()
// 			if (typeof values[i] === 'string') {
// 				result += values[i].toUpperCase();
// 			} else {
// 				result += values[i]; // use the value as is if not a string
// 			}
// 		}
// 	}
// 	return result;
// }
// // usage
// const myName = 'Modest';
// const age = 42;
// const formatted = myTag`My name is ${myName} and I am ${age} years old.`;
// console.log(formatted); // "My name is MODEST and I am 42 years old."
// =====================================================================

// ===========================Task tag-func===================================
// UA: Створіть тег-функцію currency, яка формує числа до двох знаків післея коми
//     і додає знак долара перед числом в шаблонному літералі.
// EN: Create a currency tag function that forms numbers up to two decimal digits.
//     and adds a dollar sign before the number in the template literal.

// function currency(strings, ...values) {
// 	// initialize an empty result string
// 	let result = '';

// 	// iterate over the strings array
// 	for (let i = 0; i < strings.length; i++) {
// 		// add the current string segment to the result
// 		result += strings[i];
// 		// if there is a corresponding value, format it as a currency with two decimal digits
// 		if (i < values.length) {
// 			result += `$${values[i].toFixed(2)}`;
// 		}
// 	}
// 	return result;
// }

// // Usage
// const price = 42.567;
// const formattedPrice = currency`The total cost is: ${price}`;

// console.log(formattedPrice); // "The total cost is: $42.57"
// =====================================================================

// ===========================Task 21===================================
// UA: Створіть функцію, яка повинна вивести в консоль таку піраміду:
//     pyramid(1) = '#'
//
//     pyramid(2) = ' # '
//                  '###'
//
//     pyramid(3) = '  #  '
//                  ' ### '
//                  '#####'
// EN: Create a function that should display the next pyramid in the console:
//     pyramid(1) = '#'
//
//     pyramid(2) = ' # '
//                  '###'
//
//     pyramid(3) = '  #  '
//                  ' ### '
//                  '#####'

// solution via nested for-loop:
// function pyramid(levels) {
// 	for (let i = 0; i < levels; i++) {
// 		let line = '';
// 		// add spaces on the left
// 		for (let j = 0; j < levels - i - 1; j++) {
// 			line += ' ';
// 		}
// 		// add '#' characters
// 		for (let k = 0; k < 2 * i + 1; k++) {
// 			line += '#';
// 		}
// 		// output the current line
// 		console.log(line);
// 	}
// }

// // solution via determing width for characters and spaces needed:
// function pyramid(levels) {
// 	// Determine the maximum width of the pyramid (the base)
// 	const maxWidth = 2 * levels - 1;
// 	// Iterate through each level of the pyramid
// 	for (let i = 1; i <= levels; i++) {
// 		// Calculate the number of '#' characters for the current level
// 		const numChars = 2 * i - 1;
// 		// Calculate the number of spaces needed on both sides
// 		const numSpaces = (maxWidth - numChars) / 2;
// 		// Create the line for the current level
// 		let line = '';
// 		// Add spaces on the left
// 		for (let j = 0; j < numSpaces; j++) {
// 			line += ' ';
// 		}
// 		// Add '#' characters
// 		for (let j = 0; j < numChars; j++) {
// 			line += '#';
// 		}
// 		// Add spaces on the right
// 		for (let j = 0; j < numSpaces; j++) {
// 			line += ' ';
// 		}
// 		// Output the current line
// 		console.log(line);
// 	}
// }

// pyramid(1);
// pyramid(2);
// pyramid(3);
// =====================================================================

// ===========================Task ??===================================
// Task 08. String.fromCodePoint
// UА: Створіть функцію, яка виведе в консоль рядок в форматі 'символ - код'
//     для числових кодів у діапазоні 78000 - 80000.
// EN: Create a function that displays a line in the format 'character - code' to the console
//     for codes in the range of 78000 - 80000.

// solution via String.fromCodePoint(code) method:
// function displayCharacterCodes() {
// 	for (let code = 78000; code <= 80000; code++) {
// 		// Convert the Unicode code to a character
// 		const character = String.fromCodePoint(code);

// 		// Display the character and its code
// 		console.log(`${character} - ${code}`); // ...𓡲 - 79986, 𓡳 - 79987 ...
// 	}
// }

/* NB! Certain Unicode characters may not render correctly in the console. 
   This can happen due to limitations in the console's font or encoding support.
   So, let's show how to modify code that explicitly checks if the character  
   is printable and, if not, displays a placeholder, like this: */

// function isPrintableCharacter(code) {
// 	// Check if the character is printable
// 	return (
// 		(code >= 32 && code <= 126) ||
// 		(code >= 160 && code <= 55295) ||
// 		(code >= 57344 && code <= 65535)
// 	);
// }
// // but show anyway despite the range we have in the task is out of the check and not apply to our solution
// function displayCharacterCodes() {
// 	for (let code = 78000; code <= 80000; code++) {
// 		// Check if the character is printable
// 		if (isPrintableCharacter(code)) {
// 			// Convert the Unicode code to a character
// 			const character = String.fromCodePoint(code);

// 			// Display the character and its code in the specified format
// 			console.log(`${character} - ${code}`);
// 		} else {
// 			// Display a placeholder for non-printable characters
// 			console.log(`Character Not Supported - ${code}`); // ..Character Not Supported - 79986, ...
// 		}
// 	}
// }

// lets's try code check by comparing the code point of the character using codePointAt method:
// function displayCharacterCodes() {
// 	for (let code = 78000; code <= 80000; code++) {
// 		// attempt to convert the code to a character
// 		let character = String.fromCodePoint(code);

// 		// check if the conversion was successful, or if the character is not printable
// 		if (!character || character.codePointAt(0) !== code) {
// 			// if not successful, display the code point directly
// 			character = String(code);
// 		}

// 		// Display the character and its code in the specified format
// 		console.log(`${character} - ${code}`); // ...𓡲 - 79986, 𓡳 - 79987 ...
// 	}
// }

/* but in this code, if a character is not supported or not printable in the
   console's font, it will display the "REPLACEMENT CHARACTER" (U+FFFD) along
   with the Unicode code point 65533. This unicode code point is often used as
   a placeholder for characters that cannot be displayed or are not supported
   in certain environments, including console outputs that have limitations in
   rendering specific Unicode characters. This should ensure that you see the 
   'character - code' format for the entire specified range, even for unsupported 
   characters */

// function displayCharacterCodes() {
// 	for (let code = 78000; code <= 80000; code++) {
// 		// convert the Unicode code to a character
// 		const character = String.fromCodePoint(code);

// 		// display the character and its code in the specified format
// 		console.log(`${character || String.fromCodePoint(65533)} - ${code}`);
// 	}
// }

// display the character codes in the range
// displayCharacterCodes();
// =====================================================================

// Task 16666666666666666666666666666666666666666666
// UA: В нас є масиви чисел nums1 та nums2. Потрібно вивести в консоль усі можливі варіанти
//     підмасиву від заданого. Для прикладу:
//     task case1: const nums1 = [1, 2, 3];
//     Expected outputs: [], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]
//     task case2: const nums2 = [0];
//     Expected outputs: [[], 0];
// EN: We have an array of numbers nums. It is necessary to output to the console
//     all possible variants of the subarray from the given one. For example:
//     task case1: const nums1 = [1, 2, 3];
//     Expected outputs: [], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]
//     task case2: const nums2 = [0];
//     Expected outputs: [[], 0];

// // solution:
// var subsets = function (nums) {
// 	let result = [[]];

// 	function recurse(index, currentArr) {
// 		for (let i = index; i < nums.length; i++) {
// 			currentArr.push(nums[i]);
// 			result.push([...currentArr]);
// 			recurse(i + 1, currentArr);
// 			currentArr.pop(); // backtrack
// 		}
// 	}
// 	recurse(0, []);
// 	return result; // backtrack
// };

// // task case1:
// const nums1 = [1, 2, 3];
// console.log(subsets(nums1)); // [], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]

// // task case2:
// const nums2 = [0];
// console.log(subsets(nums2)); // [], [[], 0]

// Task 20
// UA: Ми маємо відсортований масив чисел arr. Створіть функцію
//     binarySearch(arr, value), яка отримує на вхід цей масив
//     та будь-яке значення зі створеного масиву. В результаті роботи
//     функції, отримаємо індекс заданого значення або -1.
//     Робота функції повинна здійснюватись на бінарному пошуку.
//     Результат покажіть в консолі.
// EN: We got an array of numbers in sorted order. Implement
//     function binarySearch(arr, value), which takes an array
//     and a value from the array and returns the index of this
//     value or -1. Function should use binary search.
//     Display the result in the console.

// const arr = [2, 3, 4, 5, 6, 7, 8, 9, 12, 13];

// function binarySearch(arr, value) {
// 	let leftIndex = 0;
// 	let rightIndex = arr.length - 1;
// 	let midIndex;

// 	// перевірка якщо значення виходить за межі діапазону заданого масиву
// 	if (value > arr[rightIndex] || value < arr[leftIndex]) {
// 		return -1;
// 	}

// 	// пошук індекса шляхом збігання його із середнім значенням для імплементації бінарного пошуку
// 	while (leftIndex <= rightIndex) {
// 		midIndex = Math.floor((leftIndex + rightIndex) / 2);
// 		console.log(`midIndex: ${midIndex}`);

// 		if (value === arr[midIndex]) {
// 			return midIndex; // середній індекс збігся із заданим значенням для пошуку
// 		} else if (value > arr[midIndex]) {
// 			// шукаємо в правій половині
// 			leftIndex = midIndex + 1; // наступний крок для пошуку (рухаємось вправо)
// 		} else {
// 			// шукаємо в лівій половині
// 			rightIndex = midIndex - 1; // наступний крок для пошуку (рухаємось вліво)
// 		}
// 	}

// 	return -1;
// }

// console.log(binarySearch(arr, 5));
// console.log(binarySearch(arr, -3));
// console.log(binarySearch(arr, 16));
// console.log(binarySearch(arr, 8));
// console.log(binarySearch(arr, 2));

// =====================Task 05===================================
// UA: Згенеруйте масив чисел в діапазоні від 0 до 100.
//     Підрахуйте та виведіть в консоль суму тих елементів, значення яких більше 50.
// EN: Generate an array of numbers in the range from 0 to 100.
//     Calculate and display the sum of the elements, which are greater than 50.

// Array.range = function (start, count) {
// 	return Array.from(Array(count), () => start++);
// 	//return Array(count).fill().map( x => start++ ); // possible way
// };
// let arr = Array.range(0, 101);
// console.log(arr);

// const sumNumsMoreThan50 = arr
// 	.filter((num) => num > 50)
// 	.reduce((acc, curr) => acc + curr);
// console.log(sumNumsMoreThan50);

// Task 07. endsWith
// RU: Создайте функцию, которая на вход получает массив имен файлов и расширение файла
//     и возвращает новый массив, который содержит файлы указанного расширения.
// EN: Create a function that gets an array of file names and a file extension as its parameters
//     and returns a new array that contains the files of the specified extension.

// ============================Task ??===================================
// UA: В нас є функція getDayNum(), яка повертає порядковий номер дня тижня
//     починаючи з понеділка: для понеділка - 1, для вівторка - 2 і т. д.
//     Для створення цієї функції було використано умову if-else, для
//     оптимізації - switch. Можете ще більше оптимізувати цю функцію
//     використавши структуру Map?
// EN: We have a getDayNum() function that returns the ordinal number of
//     the day of the week starting from Monday: 1 for Monday, 2 for Tuesday,
//     and so on. An if-else condition was used to create this function,
//     and a switch was used for optimization. Can you further optimize
//     this function by using the Map structure?

// function getDayNum(day) {
// 	if (day == 'Понеділок') {
// 		return 1;
// 	}
// 	if (day == 'Вівторок') {
// 		return 2;
// 	}
// 	if (day == 'Середа') {
// 		return 3;
// 	}
// 	if (day == 'Четверг') {
// 		return 4;
// 	}
// 	if (day == "П'ятниця") {
// 		return 5;
// 	}
// 	if (day == 'Субота') {
// 		return 6;
// 	}
// 	if (day == 'Неділя') {
// 		return 7;
// 	}
// }
// console.log(getDayNum('Вівторок')); // 2

// optimisation via switch:
/*A switch statement can replace multiple if checks.
   It gives a more descriptive way to compare a value with 
   multiple variants.
   switch(x) {
     case 'value1':  // if (x === 'value1')
      ...
      [break]
     case 'value2':  // if (x === 'value2')
      ...
      [break]
     default:
      ...
      [break]
   }
   The value of x is checked for a strict equality to the value from the first 
   case (that is, value1) then to the second (value2) and so on. If the equality
   is found, switch starts to execute the code starting from the corresponding 
   case, until the nearest break (or until the end of switch). If no case is 
   matched then the default code is executed (if it exists).
*/
// function getDayNum(day) {
// 	switch (day) {
// 		case 'Понеділок':
// 			console.log(1);
// 			break;
// 		case 'Вівторок':
// 			console.log(2);
// 			break;
// 		case 'Середа':
// 			console.log(3);
// 			break;
// 		case 'Четверг':
// 			console.log(4);
// 			break;
// 		case "П'ятниця":
// 			console.log(5);
// 			break;
// 		case 'Субота':
// 			console.log(6);
// 			break;
// 		case 'Неділя':
// 			console.log(7);
// 			break;
// 	}
// }
// console.log(getDayNum('Четверг')); // 4

// solution via new Map()
/* Map is a collection of keyed data items, just like an Object. But
   the main difference is that Map allows keys of any type. So, here
   to optimise the code, we need methods:
   const map = new Map() – creates the map;
   map.set(key, value) – stores the value by the key;
   map.get(key) – returns the value by the key, undefined if key doesn’t exist in map;
*/
// function getDayNum(day) {
// 	const dayMap = new Map();
// 	dayMap.set('Понеділок', 1);
// 	dayMap.set('Вівторок', 2);
// 	dayMap.set('Середа', 3);
// 	dayMap.set('Четверг', 4);
// 	dayMap.set("П'ятниця", 5);
// 	dayMap.set('Субота', 6);
// 	dayMap.set('Неділя', 7);
// or shoter version:
// const dayMap = new Map([
// 	['Понеділок', 1],
// 	['Вівторок', 2],
// 	['Середа', 3],
// 	['Четверг', 4],
// 	["П'ятниця", 5],
// 	['Субота', 6],
// 	['Неділя', 7],
// ]);
// 	return dayMap.get(day);
// }
// console.log(getDayNum('Неділя')); // 7
// ======================================================================

// ============================Task 04================================================
// UA: У нас є функція doubled. Можете більш лаконічним способом переписати
// функціональний вираз?
// EN: We have the "doubled" function. Can you rewrite the function expression
// in a more concise way?

const numbers = [1, 2, 3];
// const doubled = numbers.map(function(num) {
//   return num * 2;
// });
// console.log(doubled); // Output: [2, 4, 6]

// solution via arrow function
const doubled = numbers.map((num) => num * 2);
console.log(doubled); // Output: [2, 4, 6]
// ===================================================================================
// ===========================Task 07===================================
// UA: Напишіть функцію ucFirst(str), яка повертає рядок str у якого
//     перший символ буде у верхньому регістрі, наприклад:
//     ucFirst("modest") == "Modest";
// EN: Write a function ucFirst(str) that returns the string str with
//     the uppercased first character, for instance:
//     ucFirst("modest") == "Modest";

// // solution via str[pos], and str.slice() and concatenation:
// // we can’t 'replace' the first character, because strings in JavaScript are
// // immutable, but we can make a new string based on the existing one, with
// // the uppercased first character:
// // let newStr = str[0].toUpperCase() + str.slice(1);
// // But, if str is empty, then str[0] is undefined, and as undefined doesn’t
// // have the toUpperCase() method, we’ll get an error.
// // The easiest way out is to add a test for an empty string, like this:
// function ucFirst(str) {
//   if (!str) return str;
//   return str[0].toUpperCase() + str.slice(1);
// }

// // solution via str.at() and str.substring() and concatenation:
// function ucFirst(str) {
// 	let firstCharUppercased;
// 	let restStr;
// 	if (!str) return str;

// 	firstCharUppercased = str.at(0).toUpperCase();
// 	restStr = str.substring(1);
// 	return firstCharUppercased + restStr;
// }

// console.log(ucFirst('modest')); // Modest
// =====================================================================

// 😒============================== ?? ===================================
/*  Знайдіть максимальну різницю між двома елементами заданого масиву при
    цьому не використовувати вбудовані методи.
*/
// Solution:
const myArr11 = [7, 1, 5, 3, 6, 4];
function maxDifference(arr) {
  let minEle = arr[0]; // припустим, що перший елемент масиву - це елемент з мінімальним значенням
  let maxDiff = 0; // початкове значення для максимальної різниці

  // ітеруємо по усіх елементах масиву
  for (let i = 1; i < arr.length; i++) {
    // знаходимо різницю між поточним елементом та мінімальним елементом
    let diff = arr[i] - minEle;

    if (diff > maxDiff) {
      maxDiff = diff; // присвоюємо значення змінній maxDiff
    }

    // якщо поточний елемент менше мінімального
    if (arr[i] < minEle) {
      minEle = arrp[i]; // то визначаєм поточний елемент як елемент із мінімальним значенням
    }
  }
  return maxDiff;
}
console.log(maxDifference(myArr11)); // 5
/* Чому не 6 (7–1)? Бо цей алгоритм не дозволяє брати різницю між першим елементом (7) і
  другим елементом (1) у зворотному порядку. Він завжди рахує arr[i] - minEle, де minEle
  — це мінімум серед попередніх елементів, а не серед усіх. Тобто:
  Для 7 і 1 різниця була б 7 - 1 = 6. Але коли ми дійшли до 7, мінімального ще не було (бо
  це перший елемент). Коли ми дійшли до 1, він став новим мінімальним, але ми вже не можемо
  повернутися назад до 7.
*/
