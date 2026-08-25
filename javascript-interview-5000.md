Категория
Текст вопроса
- id: стабильный-id
- tags: тег-1, тег-2 (необязательно)
- level: junior|middle|senior (необязательно)
Ответ — обычный markdown. Внутри ответа не используй # и ## — только ### и ниже. Между вопросами можно ставить ---, парсер его пропустит.
Источник: https://github.com/sudheerj/javascript-interview-questions (500 вопросов) -->
JavaScript
Какие возможные способы создания объектов в JavaScript
- id: sudheerj-js-001
- tags: javascript, what-are-the-possible-ways-to-create-obj
- level: junior
Существует множество способов создания объектов в JavaScript, перечисленных ниже:
1. Синтаксис литерала объекта:
Синтаксис литерала объекта (или инициализатор объекта) — это набор пар «имя‑значение», разделённых запятыми и заключённых в фигурные скобки.
```javascript
var object = {
  name: "Sudheer",
  age: 34,
};
```
Значения свойств литерала объекта могут быть любого типа данных, включая массив, функцию и вложенный объект.
Примечание: это один из самых простых способов. pal наследование. Второй аргумент является необязательным и используется для создания свойств в только что созданном объекте.  
Следующий код создаёт новый пустой объект, прототипом которого является `null`.  
```javascript
var object = Object.create(null);
```  
Следующий пример создаёт объект вместе с дополнительными новыми свойствами.  
```javascript
let vehicle = {
  wheels: "4",
  fuelType: "Gasoline",
  color: "Green",
};
let carProps = {
  type: {
    value: "Volkswagen",
  },
  model: {
    value: "Golf",
  },
};

var car = Object.create(vehicle, carProps);
console.log(car);
```  
4. Функциональный конструктор:  
В этом подходе создаётся любая функция, и к ней применяется оператор `new` для создания экземпляров объектов. Это был основной способ реализовать конструктор‑ориентированное ООП до появления классов ES6.  
```javascript
function Person(name) {
  this.name = name;
  this.age = 21;
}
var object = new Person("Sudheer");
```  
5. Function Если результат — ненулевой объект, используйте его, иначе просто используйте новый экземпляр.
```javascript
console.log(result && typeof result === 'object' ? result : newInstance);
```

6. Метод `assign` объекта:  
Метод `Object.assign` используется для копирования всех свойств из одного или нескольких исходных объектов и помещения их в целевой объект. Он в основном применяется для клонирования и объединения.  
Следующий код создаёт новый объект `staff`, копируя свойства его компании и машины.
```javascript
const orgObject = { company: "XYZ Corp" };
const carObject = { name: "Toyota" };
const staff = Object.assign({}, orgObject, carObject);
```

7. Синтаксис класса ES6:  
ES6 вводит возможность классов для создания объектов. Это синтаксический сахар поверх прототипной системы.
```javascript
class Person {
  constructor(name) {
    this.name = name;
  }
}

var object = new Person("Sudheer");
```

8. Паттерн Singleton:  
Singleton — это объект, который может Прототипная цепочка — это ключевая концепция модели наследования в JavaScript. Она позволяет объектам наследовать свойства и методы от других объектов. Когда вы пытаетесь получить доступ к свойству или методу объекта, JavaScript сначала ищет его в самом объекте. Если он не найден, движок смотрит на внутреннюю ссылку [[Prototype]] объекта (доступную через Object.getPrototypeOf(obj) или устаревшее свойство __proto__) и продолжает поиск по цепочке вверх, пока не найдет свойство или не достигнет конца (обычно null).
Для объектов, созданных с помощью функций‑конструкторов, прототипная цепочка начинается с экземпляра, затем ссылается на объект .prototype конструктора и продолжается оттуда. Например:
```javascript
function Person() {}
const person1 = new Person();

console.log(Object.getPrototypeOf(person1) === Person.prototype); // true
```
Этот механизм позволяет делиться свойствами и методами между объектами, обеспечивая переиспользование кода и форму наследования.
Итоги:
* Прототип ... ll(thisArg, arg1, arg2, …)
- Пример:
  var employee1 = { firstName: "John", lastName: "Rodson" };
var employee2 = { firstName: "Jimmy", lastName: "Baily" };

function invite(greeting1, greeting2) {
console.log(
    greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2
);
}

invite.call(employee1, "Hello", "How are you?"); // Hello John Rodson, How are you?
invite.call(employee2, "Hello", "How are you?"); // Hello Jimmy Baily, How are you?

apply
- Описание: Метод apply() аналогичен call(), но принимает аргументы функции в виде массива (или массивоподобного объекта), а не отдельными параметрами.
- Синтаксис:
  func.apply(thisArg, [argsArray])
- Пример:
  var employee1 = { firstName: "John", lastName: "Rodson" };
var employee2 = { firstName: "Jimmy", lastName: "Baily" };

function invite(greeting1, greeting2) {
console.log(
    greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2
);
}

invite.apply(employee1, Бэйли, как ты?

Сводка
Метод
Вызывает функцию сразу же?
Как передаются аргументы
Возвращаемое значение
call
Да
Список, разделённый запятыми
Результат функции
apply
Да
Массив или массивоподобный объект
Результат функции
bind
Нет
(Необязательно) заранее задать, затем остальные
Новая функция
Ключевые моменты
- call и apply почти взаимозаменяемы; оба вызывают функцию сразу, но отличаются способом передачи аргументов.
- Совет: «call — для списка, разделённого запятыми, apply — для массива».
- bind не выполняет функцию сразу. Вместо этого он создаёт новую функцию с указанным значением this и необязательными аргументами, которую можно вызвать позже.
- Используйте call или apply, когда нужно сразу вызвать функцию с определённым контекстом this. Используйте bind, когда нужно создать новую функцию с определённым контекстом this для последующего вызова.

Что такое JSON и его общие операции
- id: sudheerj-js-004
- теги: javascript, what-is-json-and-its-common-operations
- уровень: junior
JSON (JavaScript Object Notation) — это цель-метода-array-slice-m
- уровень: junior
Метод slice() в JavaScript используется для извлечения части массива, возвращая новый массив, содержащий выбранные элементы. Он не изменяет исходный массив. Метод принимает два аргумента:
- start: индекс, с которого начинается извлечение (включительно).
- end (необязательно): индекс, перед которым следует завершить извлечение (исключительно). Если опущен, извлечение продолжается до конца массива.
Вы также можете использовать отрицательные индексы, которые считаются от конца массива.
Примеры:
```js
let arrayIntegers = [1, 2, 3, 4, 5];

let arrayIntegers1 = arrayIntegers.slice(0, 2);    // [1, 2]
let arrayIntegers2 = arrayIntegers.slice(2, 3);    // [3]
let arrayIntegers3 = arrayIntegers.slice(4);       // [5]
let arrayIntegers4 = arrayIntegers.slice(-3, -1);  // [3, 4]
```
Примечание: Метод slice() не мутирует (не изменяет) исходный массив; вместо этого он возвращает новый массив, содержащий извлечённые элементы.

Какова цель массива? arrayIntegers1 = arrayIntegersOriginal1.splice(0, 2);
// arrayIntegers1: [1, 2]
// arrayIntegersOriginal1 (после): [3, 4, 5]

// Удалить все элементы, начиная с индекса 3
let arrayIntegers2 = arrayIntegersOriginal2.splice(3);
// arrayIntegers2: [4, 5]
// arrayIntegersOriginal2 (после): [1, 2, 3]

// Удалить 1 элемент в индексе 3, затем вставить «a», «b», «c» в эту позицию
let arrayIntegers3 = arrayIntegersOriginal3.splice(3, 1, "a", "b", "c");
// arrayIntegers3: [4]
// arrayIntegersOriginal3 (после): [1, 2, 3, "a", "b", "c", 5]

Примечание:
- Метод splice() изменяет исходный массив.
- Он возвращает массив, содержащий удалённые элементы (если такие есть).
- Его можно использовать как для удаления, так и для вставки элементов в одной операции.

В чём разница между slice и splice
- id: sudheerj-js-007
- tags: javascript, what-is-the-difference-between-slice-and
- level: junior

Ниже перечислены ключевые различия между методами slice() и splice() в JavaScript Map  
Типы ключей  
Допустимы только строки и символы  
Любое значение может быть использовано в качестве ключа (объекты, функции, примитивы)  
Порядок ключей  
Ключи неупорядочены (на практике порядок вставки обычно сохраняется для строковых ключей, но не гарантируется)  
Ключи упорядочены по порядку вставки; итерация следует порядку вставки  
Свойство size  
Нет встроенного способа получить количество ключей; необходимо использовать Object.keys(obj).length  
Используйте свойство .size для получения количества элементов  
Итерабельность  
Не является напрямую итерируемым; необходимо использовать Object.keys, Object.values или Object.entries  
Можно итерировать напрямую с помощью for...of, .keys(), .values(), .entries()  
Прототип  
Имеет цепочку прототипов; могут существовать свойства по умолчанию, которые конфликтуют с пользовательскими ключами (можно избежать, используя Object.create(null))  
Не имеет прототипа, поэтому нет свойств по умолчанию  
Производительность  
Может быть менее эффективен при частых добавлениях/удалениях  
Оптимизирован для частых добавлений и удалений  
Сериализация  
Можно легко сериализовать в JSON  
Нельзя напрямую сериализовать в JSON  
Что такое истина, потому что строка преобразуется в число.  
- 0 == false истинно, потому что false преобразуется в 0.  

Примеры:
```javascript
0 == false            // true (нестрогое сравнение, приведение типов)
0 === false           // false (строгое сравнение, разные типы)
1 == "1"              // true (строка преобразуется в число)
1 === "1"             // false (разные типы)
null == undefined     // true (особый случай)
null === undefined    // false (разные типы)
'0' == false          // true ('0' преобразуется в 0)
'0' === false         // false (разные типы)
NaN == NaN            // false (NaN никогда не равно самому себе)
NaN === NaN           // false
[] == []              // false (разные объекты массива)
[] === []             // false
{} == {}              // false (разные ссылки на объект)
{} === {}             // false
```

Что такое лямбда‑выражения или стрелочные функции  
- id: sudheerj-js-010  
- tags: javascript, определено
```javascript
const arrowFunc4 = (a, b) => {
  // Для нескольких операторов требуются фигурные скобки и явный return
  const sum = a + b;
  return sum * 2;
};
```

Что такое функция первого класса
- id: sudheerj-js-011
- tags: javascript, what-is-a-first-class-function
- level: junior

В JavaScript функции первого класса (функции‑граждане первого порядка) означают, что функции рассматриваются как любые другие переменные. Это означает:
1. Вы можете присвоить функцию переменной.
2. Вы можете передать функцию в качестве аргумента другой функции.
3. Вы можете вернуть функцию из другой функции.

Эта возможность позволяет использовать мощные шаблоны, такие как обратные вызовы, функции высшего порядка, обработка событий и функциональное программирование в JavaScript.

Например, функция‑обработчик ниже присваивается переменной, а затем передаётся в качестве аргумента методу `addEventListener`.
```javascript
const handler = () => console.log("This is a click handler function");
document.addEventListener("click", handler);
``` ```javascript
return another function)
  const firstOrderFunc = () => 
    console.log("Hello, I am a first-order function");

  // Функция высшего порядка (принимает функцию в качестве аргумента)
  const higherOrder = (callback) => callback();

  // Передача функции первого порядка функции высшего порядка
  higherOrder(firstOrderFunc);
```

В этом примере:
1. `firstOrderFunc` — обычная (первого порядка) функция.
2. `higherOrder` — функция высшего порядка, потому что принимает другую функцию в качестве аргумента.
3. `firstOrderFunc` — также называется функцией‑колбэком, так как ей передают и вызывают её в другой функции.

**Что такое унарная функция**  
- **id**: sudheerj-js-014  
- **теги**: javascript, what-is-a-unary-function  
- **уровень**: junior  

Унарная функция (также известная как монада) — это функция, принимающая ровно один аргумент. Термин «унарный» просто указывает на арность функции — количество её параметров.  

Рассмотрим пример унарной функции:
```javascript
const unaryFunction
``` ```javascript
const curryUnaryFunction = (a) => (b) => (c) => a + b + c;

console.log(curryUnaryFunction(1));       // Возвращает: функцию (b) => ...
console.log(curryUnaryFunction(1)(2));    // Возвращает: функцию (c) => ...
console.log(curryUnaryFunction(1)(2)(3)); // Вывод: 6
```

Каждая функция в цепочке принимает один аргумент и возвращает следующую функцию, пока не будут предоставлены все аргументы и не будет вычислен окончательный результат.  

**Преимущества каррирования**  
- Улучшает повторное использование кода → Вы можете частично применять функции с известными аргументами.  
- Облегчает функциональную композицию → Проще комбинировать небольшие чистые функции.  
- Способствует чистому, модульному коду → Вы можете разбивать логику на мелкие функции с единой ответственностью.  

**Что такое чистая функция**  
- id: sudheerj-js-016  
- tags: javascript, what-is-a-pure-function  
- level: junior  

Чистая функция — это функция, вывод которой зависит только от её входных аргументов и не производит побочных эффектов. Это означает, что при одинаковых входных данных чистая функция всегда будет возвращать одинаковый результат. -pure-functions
- уровень: младший
Некоторые из основных преимуществ чистых функций перечислены ниже:
- Более простое тестирование: поскольку вывод зависит только от входных данных, чистые функции легко тестировать.
- Предсказуемость: отсутствие скрытых побочных эффектов упрощает понимание поведения.
- Неизменяемость: чистые функции соответствуют лучшим практикам ES6, например, предпочтению const вместо let, что поддерживает более безопасный и поддерживаемый код.
- Отсутствие побочных эффектов: сокращает ошибки, связанные с общим состоянием или мутацией.

Какова цель ключевого слова let
- id: sudheerj-js-018
- теги: javascript, what-is-the-purpose-of-the-let-keyword
- уровень: младший
Ключевое слово let в JavaScript используется для объявления локальной переменной с блочной областью видимости. Это означает, что переменные, объявленные с помощью let, доступны только внутри блока, инструкции или выражения, где они определены. Это значительное улучшение по сравнению со старым ключевым словом var, которое имеет область видимости функции (или глобальную, если объявлено вне функции) и не учитывает Ошибки и баги, связанные с областью видимости переменных.

В чём разница между let и var  
- id: sudheerj-js-019  
- tags: javascript, what-is-the-difference-between-let-and-v  
- level: junior  

Вы можете перечислить различия в табличном формате  

var  
let  

Он доступен с самого начала JavaScript  
Введён в ES6  

Имеет область видимости функции  
Имеет блочную область видимости  

Объявление переменной будет поднято (hoisted) и инициализировано как undefined  
Поднимается, но не инициализируется  

Можно повторно объявить переменную в той же области видимости  
Невозможно повторно объявить переменную  

Возьмём пример, чтобы увидеть разницу,
```javascript
function userDetails(username) {
  if (username) {
    console.log(salary); // undefined из‑за поднятия
    console.log(age); // ReferenceError: Невозможно обратиться к 'age' до инициализации
    let age = 30;
    var salary = 10000;
  }
  console.log(salary); //10000 (доступно благодаря функции)
  console.log(age); //ошибка: age не определён (из‑за
}
``` В нескольких ветках case оператора switch вы получите SyntaxError. Это происходит потому, что в JavaScript все ветки case внутри оператора switch разделят одну и ту же блочную область видимости. Например:
```javascript
let counter = 1;
switch (x) {
  case 0:
    let name;
    break;
  case 1:
    let name; // SyntaxError: Identifier 'name' has already been declared
    break;
}
```
Чтобы избежать этой ошибки, вы можете создать новую блочную область видимости внутри каждой ветки case, обернув код в фигурные скобки {}. Таким образом, каждое объявление let или const будет ограничено только этим блоком, и ошибки повторного объявления не возникнут:
```javascript
let counter = 1;
switch (x) {
  case 0: {
    let name;
    // код для case 0
    break;
  }
  case 1: {
    let name; // Нет SyntaxError
    // код для case 1
    break;
  }
}
```
Это означает, что чтобы безопасно переопределять переменные в разных ветках оператора switch, оберните код каждой ветки в собственный блок с помощью фигурных скобок. Это гарантирует, что каждая переменная ```
ounter2 = 2;
}
```

Что такое IIFE (Immediately Invoked Function Expression)  
- id: sudheerj-js-023  
- tags: javascript, what-is-an-iife-immediately-invoked-func  
- level: junior  

IIFE (Immediately Invoked Function Expression) — это функция JavaScript, которая выполняется сразу после её определения. Сигнатура выглядит следующим образом,  
```javascript
(function () {
  // logic here
})();

```  

Основная причина использования IIFE — обеспечить приватность данных, поскольку любые переменные, объявленные внутри IIFE, недоступны внешнему коду. То есть, если попытаться обратиться к переменным из IIFE, будет выдана ошибка, как показано ниже,  
```javascript
(function () {
  var message = "IIFE";
  console.log(message);
})();
console.log(message); //Error: message is not defined
```  

Как декодировать или закодировать URL в JavaScript?  
- id: sudheerj-js-024  
- tags: javascript, how-do-you-decode-or-encode-a-url-in-jav  
- level: junior  

Функция `encodeURI()` используется для кодирования URL. Эта функция требует a Функция с мемоизацией,
```javascript
const memoizeAddition = () => {
  let cache = {};
  return (value) => {
    if (value in cache) {
      console.log("Fetching from cache");
      return cache[value]; // Здесь нельзя использовать cache.value, так как имя свойства начинается с числа, что не является действительным идентификатором JavaScript. Поэтому доступ только через квадратные скобки.
    } else {
      console.log("Calculating result");
      let result = value + 20;
      cache[value] = result;
      return result;
    }
  };
};
// возвращённая функция из memoizeAddition
const addition = memoizeAddition();
console.log(addition(20)); //вывод: 40 вычислено
console.log(addition(20)); //вывод: 40 из кеша
```

Что такое Hoisting
- id: sudheerj-js-026
- tags: javascript, what-is-hoisting
- level: junior
Hoisting — это поведение JavaScript по умолчанию, при котором объявления переменных и функций перемещаются в начало их области видимости до выполнения кода. Это означает, что вы можете or + " color";
};
```
В то время как классы ES6 могут быть определены как альтернатива
```javascript
class Bike {
  constructor(color, model) {
    this.color = color;
    this.model = model;
  }

  getDetails() {
    return this.model + " bike has" + this.color + " color";
  }
}
```

Что такое замыкания
- id: sudheerj-js-028
- tags: javascript, what-are-closures
- level: junior
Замыкание — это комбинация функции, объединённой (заключённой) вместе с её лексическим окружением, в котором эта функция была объявлена. То есть это внутренняя функция, имеющая доступ к переменным, функциям и другим данным внешней (окружающей) функции даже после завершения выполнения внешней функции. У замыкания три цепочки областей видимости.
1. Собственная область видимости, где переменные определены между её фигурными скобками
2. Переменные внешней функции
3. Глобальные переменные
Рассмотрим пример концепции замыкания,
```javascript
function Welcome(name) {
  var greetingInfo = function (message) {
``` pt, что-это-область-в-javascript
- level: junior
Область видимости — это доступность переменных, функций и объектов в определённой части вашего кода во время выполнения. Другими словами, область определяет видимость переменных и других ресурсов в разных частях вашего кода.

What is a service worker
- id: sudheerj-js-032
- tags: javascript, what-is-a-service-worker
- level: senior
Сервисный воркер — это, по сути, скрипт (файл JavaScript), который работает в фоновом режиме, отдельно от веб‑страницы, и предоставляет функции, не требующие веб‑страницы или взаимодействия с пользователем. Некоторые из основных функций сервисных воркеров: богатый офлайн‑опыт (разработка веб‑приложений с приоритетом офлайн), периодическая синхронизация в фоне, push‑уведомления, перехват и обработка сетевых запросов, а также программное управление кэшем ответов.

How do you manipulate DOM using a service worker
- id: sudheerj-js-033
- tags: javascript, how-do-you-manipulate-dom-using-a-servic
- level: senior
Сервисный воркер не может s: javascript, what-is-web-storage
- level: junior
Web storage — это API, предоставляющий механизм, позволяющий браузерам хранить пары ключ‑значение локально в браузере пользователя, гораздо более интуитивно, чем с помощью cookie. Web storage предоставляет два механизма для хранения данных на клиенте.
1. Local storage: хранит данные для текущего источника без даты истечения.
2. Session storage: хранит данные на одну сесссию, и данные теряются при закрытии вкладки браузера.

What is a post message
- id: sudheerj-js-037
- tags: javascript, what-is-a-post-message
- level: junior
Post message — это метод, позволяющий осуществлять кросс‑доменные коммуникации между объектами Window (т.е. между страницей и открывшим её всплывающим окном, или между страницей и встроенным в неё iframe). Как правило, скрипты разных страниц могут взаимодействовать друг с другом только при соблюдении политики одного источника (один протокол, номер порта и хост).

What is a Cookie
- id: Установка даты истечения (в UTC‑времени).  
```javascript
document.cookie = "username=John; expires=Sat, 8 Jun 2019 12:00:00 UTC";
```  

2. По умолчанию cookie относится к текущей странице. Но можно указать браузеру путь, к которому относится cookie, с помощью параметра `path`.  
```javascript
document.cookie = "username=John; path=/services";
```  

Как удалить cookie  
- **id:** sudheerj-js-041  
- **tags:** javascript, how-do-you-delete-a-cookie  
- **level:** junior  

Удалить cookie можно, задав дату истечения в прошедшем времени. Значение cookie указывать не требуется. Например, удалить cookie `username` на текущей странице можно так:  
```javascript
document.cookie =
  "username=; expires=Fri, 07 Jun 2019 00:00:00 UTC; path=/;";
```  

**Примечание:** необходимо указать параметр `path`, чтобы гарантировать удаление нужного cookie. Некоторые браузеры не позволяют удалить cookie, если не указан путь.  

Какие различия между cookie, local storage и session storage  
- **id:** данные очищаются, когда сессия страницы заканчивается.

Как получить доступ к веб-хранилищу
- id: sudheerj-js-044
- tags: javascript, how-do-you-access-web-storage
- level: junior
Объект Window реализует объекты WindowLocalStorage и WindowSessionStorage, которые соответственно содержат свойства localStorage (window.localStorage) и sessionStorage (window.sessionStorage). Эти свойства создают экземпляр объекта Storage, через который можно устанавливать, получать и удалять элементы данных для конкретного домена и типа хранилища (сессия или локальное). Например, вы можете читать и записывать в объекты локального хранилища следующим образом
```javascript
localStorage.setItem("logo", document.getElementById("logo").value);
localStorage.getItem("logo");
```

Какие методы доступны в session storage
- id: sudheerj-js-045
- tags: javascript, what-are-the-methods-available-on-sessio
- level: junior
Session storage предоставляет методы для чтения, записи и очистки данных сессии
```javascript
//
``` " +
      e.newValue +
      "." 
  );
};
```

Зачем вам нужен веб‑хранилище
- id: sudheerj-js-047
- tags: javascript, why-do-you-need-web-storage
- level: junior
Веб‑хранилище более безопасно, и большие объёмы данных могут храниться локально, не влияя на производительность сайта. Кроме того, информация никогда не передаётся на сервер. Поэтому этот подход рекомендуется чаще, чем использование cookie.

Как проверить поддержку веб‑хранилища в браузере
- id: sudheerj-js-048
- tags: javascript, how-do-you-check-web-storage-browser-sup
- level: junior
Необходимо проверить поддержку браузером localStorage и sessionStorage перед использованием веб‑хранилища,
```javascript
if (typeof Storage !== "undefined") {
  // Code for localStorage/sessionStorage.
} else {
  // Sorry! No Web Storage support..
}
```

Как проверить поддержку web workers в браузере
- id: sudheerj-js-049
- tags: javascript, how-do-you-check-web-workers-browser-sup
- level: senior
Необходимо проверить поддержку браузером web workers. document.getElementById("message").innerHTML = event.data;
};
```
3. Завершить Web Worker: Web‑workers продолжают прослушивать сообщения (даже после завершения внешнего скрипта), пока их не завершат. Вы можете использовать метод terminate() для прекращения прослушивания сообщений.
  w.terminate();
4. Повторное использование Web Worker: Если установить переменную worker в undefined, код можно использовать повторно
  w = undefined;

Каковы ограничения Web Workers относительно DOM
- id: sudheerj-js-051
- tags: javascript, what-are-the-restrictions-of-web-workers
- level: senior
WebWorkers не имеют доступа к следующим объектам JavaScript, поскольку они определены во внешних файлах
1. Объект Window
2. Объект Document
3. Объект Parent

Что такое Promise
- id: sudheerj-js-052
- tags: javascript, what-is-a-promise
- level: junior
Promise — это объект JavaScript, представляющий окончательное завершение (или неудачу) асинхронной операции и её результирующее значение. Он выступает в качестве заполнителя для Обещание с значением через 5 секунд.  
* `.then()`, `.catch()` и `.finally()` используются соответственно для обработки успешного результата, ошибок и очистки.  
Поток выполнения обещания выглядит следующим образом:

Почему вам нужен promise  
- id: sudheerj-js-053  
- tags: javascript, why-do-you-need-a-promise  
- level: junior  
Promise используется для работы с асинхронными операциями, особенно в таких языках, как JavaScript, где часто применяются неблокирующие операции: сетевые запросы, ввод‑вывод файлов и таймеры. Когда операция асинхронна, она не возвращает результат сразу; вместо этого она работает в фоновом режиме и предоставляет результат позже. Обрабатывать такое без структурированного подхода может быть трудно.  
Promise применяется для:  
1. Обработки асинхронных операций.  
2. Предоставления более чистой альтернативы колбэкам.  
3. Избежания «адского» вложения колбэков.  
4. Сделать код более читаемым и поддерживаемым.

Объясните три состояния promise  
- id: sudheerj-js-054  
- tags: javascript why-do-we-need-callbacks
- уровень: junior
Колбэки нужны, потому что JavaScript — язык, ориентированный на события. Это означает, что вместо ожидания ответа JavaScript будет продолжать выполнять код, одновременно слушая другие события. Возьмём пример, где первая функция вызывает API‑запрос (смоделированный с помощью setTimeout), а следующая функция выводит сообщение в консоль.
```javascript
function firstFunction() {
  // Симулируем задержку кода
  setTimeout(function () {
    console.log("First function called");
  }, 1000);
}
function secondFunction() {
  console.log("Second function called");
}
firstFunction();
secondFunction();

// Output:
// Second function called
// First function called
```
Как наблюдается из вывода, JavaScript не ожидал ответа первой функции, и оставшийся блок кода был выполнен. Поэтому колбэки используют, чтобы убедиться, что определённый код не выполнится, пока другой код не завершит своё выполнение.

Что такое «ад колбэков»
- id: pt, how-do-you-receive-server-sent-event-not
- уровень: junior
Объект EventSource используется для получения уведомлений о событии, отправляемом сервером. Например, вы можете получать сообщения с сервера следующим образом,
```javascript
if (typeof EventSource !== "undefined") {
  var source = new EventSource("sse_generator.js");
  source.onmessage = function (event) {
    document.getElementById("output").innerHTML += event.data + "<br>";
  };
}
```

Как проверить поддержку серверных событий в браузере
- id: sudheerj-js-060
- теги: javascript, how-do-you-check-browser-support-for-ser
- уровень: junior
Вы можете проверить поддержку серверных событий в браузере перед их использованием следующим образом,
```javascript
if (typeof EventSource !== "undefined") {
  // Серверные события поддерживаются. Пишем код здесь!
} else {
  // Серверные события не поддерживаются
}
```

Какие события доступны для серверных событий
- id: sudheerj-js-061
- теги: javascript, what-are-the-events-available-for-server обратные вызовы. Будьте осторожны, слишком много уровней вложенности приводит к аду колбэков  
```javascript
loadScript("/script1.js", function (script) {
  console.log("first script is loaded");

  loadScript("/script2.js", function (script) {
    console.log("second script is loaded");

    loadScript("/script3.js", function (script) {
      console.log("third script is loaded");
      // после загрузки всех скриптов
    });
  });
});
```

Что такое цепочка промисов  
- id: sudheerj-js-064  
- tags: javascript, what-is-promise-chaining  
- level: junior  

Процесс выполнения последовательности асинхронных задач одна за другой с использованием промисов называется цепочкой промисов. Возьмём пример цепочки промисов для вычисления конечного результата,  
```javascript
new Promise(function (resolve, reject) {
  setTimeout(() => resolve(1), 1000);
})
  .then(function (result) {
    console.log(result); // 1
    return result * 2;
  })
  .then(function (result) {
    console.log(result); // 2
``` Если любой из промисов отклоняется, весь вызов Promise.all() сразу отклоняется, а ошибка передаётся в блок .catch(). Массив результатов содержит значения в том же порядке, в котором были переданы промисы, даже если они завершаются в разное время.

```javascript
const fetchUser = () => Promise.resolve({ id: 1, name: "John" });
const fetchOrders = () =>
  new Promise((resolve) => setTimeout(() => resolve([101, 102]), 200));
const fetchProfile = () => Promise.resolve("active");

Promise.all([fetchUser(), fetchOrders(), fetchProfile()])
  .then(([user, orders, status]) => {
    console.log(user); // { id: 1, name: 'John' }
    console.log(orders); // [101, 102]
    console.log(status); // 'active'
  })
  .catch((error) => {
    console.log("One of the requests failed:", error);
  });
```

Рассмотрим случай, когда один из промисов отклоняется:

```javascript
Promise.all([
  Promise.resolve("A"),
  Promise.reject(new Error("Request failed")),
  Promise.resolve("C"),
])
``` n поддерживает отмену сам по себе. Например, fetch() поддерживает отмену с помощью AbortController.
```javascript
const controller = new AbortController();
const signal = controller.signal;

const requestA = fetch("/api/a", { signal });
const requestB = Promise.reject(new Error("Server error"));
const requestC = fetch("/api/c", { signal });

Promise.all([requestA, requestB, requestC])
  .then((results) => console.log(results))
  .catch((error) => {
    console.log("Promise.all rejected:", error.message);
    controller.abort(); // Отменяет запросы fetch, которые всё ещё находятся в процессе
  });
```
В приведённом выше примере, если requestB отклоняется, Promise.all() отклоняется, но requestA и requestC не отменяются автоматически. Они продолжают выполняться, если вы явно не прерываете их с помощью базового API или пользовательской логики.
Как отменить асинхронную работу:
1. Использовать API, поддерживающее отмену, например fetch() с AbortController.
2. Для пользовательских промисов можно добавить метод cancel() или флаг, чтобы log("Caught inside the function:", error.message);
    return "fallback";
  }
}

withoutAwait().catch((err) => console.log("outside catch:", err.message));
withAwait().then((value) => console.log("withAwait result:", value));
```
Вывод:
```javascript
outside catch: Something failed
Caught inside the function: Something failed
withAwait result: fallback
```
Короче:
- `return promise` возвращает обещание, не ожидая его выполнения.
- `return await promise` ждёт завершения обещания и позволяет внешнему `try/catch` поймать ошибки.
`return await` особенно полезен, когда нужно выполнить очистку или обработать ошибку внутри той же async‑функции до её выхода.

Какова цель метода `race` в Promise
- id: sudheerj-js-067
- tags: javascript, what-is-the-purpose-of-the-race-method-i
- level: junior
Метод `Promise.race()` возвращает тот объект обещания, который первым будет выполнен (разрешён или отклонён). Возьмём пример метода `race()`, где `promise2` разрешается. инструктирует браузер использовать код JavaScript в строгом режиме. Это также включает переменные с блочной областью видимости.

Зачем нужен строгий режим
- id: sudheerj-js-069
- tags: javascript, why-do-you-need-strict-mode
- level: junior
Строгий режим полезен для написания «безопасного» JavaScript, преобразуя «плохой синтаксис» в реальные ошибки. Например, он предотвращает случайное создание глобальной переменной, выдавая ошибку, а также генерирует ошибку при присвоении в непереносимое свойство, свойство только для чтения, несуществующее свойство, несуществующую переменную или несуществующий объект.

Как объявить строгий режим
- id: sudheerj-js-070
- tags: javascript, how-do-you-declare-strict-mode
- level: junior
Строгий режим объявляется добавлением «use strict»; в начало скрипта или функции. Если объявлен в начале скрипта, он имеет глобальную область видимости.
```javascript
"use strict";
x = 3.14; // This will cause an error because x is not declared
```
и если объявить внутри назначение оператора delete
- id: sudheerj-js-072
- tags: javascript, what-is-the-purpose-of-the-delete-operat
- level: junior
Оператор delete используется для удаления свойства вместе с его значением.
```javascript
var user = { firstName: "John", lastName: "Doe", age: 20 };
delete user.age;

console.log(user); // {firstName: "John", lastName:"Doe"}
```

Что такое оператор typeof
- id: sudheerj-js-073
- tags: javascript, what-is-typeof-operator
- level: junior
Вы можете использовать оператор typeof в JavaScript, чтобы определить тип переменной. Он возвращает тип переменной или выражения.
```javascript
typeof "John Abraham"; // Возвращает "string"
typeof (1 + 2); // Возвращает "number"
typeof [1, 2, 3]; // Возвращает "object", потому что все массивы также являются объектами
```

Что такое неопределённое свойство
- id: sudheerj-js-074
- tags: javascript, what-is-undefined-property
- level: junior
Неопределённое свойство указывает, что переменной не было присвоено значение, или Значение без присваивания, когда переменная объявлена, но еще не получила значение.  
Тип null — object  
Тип undefined — undefined  
Значение null — примитивное значение, представляющее нулевую, пустую или несуществующую ссылку.  
Значение undefined — примитивное значение, используемое, когда переменной не присвоено значение.  
Указывает на отсутствие значения у переменной.  
Указывает на отсутствие самой переменной.  
При выполнении примитивных операций преобразуется в ноль (0).  
При выполнении примитивных операций преобразуется в NaN.  

Что такое eval  
- id: sudheerj-js-077  
- tags: javascript, what-is-eval  
- уровень: junior  

Функция eval() выполняет JavaScript‑код, представленный в виде строки. Строка может быть выражением JavaScript, переменной, оператором или последовательностью операторов.  
```javascript
console.log(eval("1 + 2")); //  3
```  

В чем разница между window и document  
- id: sudheerj-js-078  
- tags: javascript, what-is-the-difference-between-window-an  
- уровень: включён или нет
- id: sudheerj-js-080
- tags: javascript, how-do-you-detect-caps-lock-key-turned-o
- level: junior
Метод mouseEvent getModifierState() используется для возвращения логического значения, указывающего, активирован ли указанный модификаторный ключ. Такие модификаторы, как CapsLock, ScrollLock и NumLock, активируются при нажатии и деактивируются при повторном нажатии.
Возьмём элемент <input> для определения включён ли CapsLock, с примером:
```html
<input type="password" onmousedown="enterInput(event)" />

<p id="feedback"></p>

<script>
  function enterInput(e) {
    var flag = e.getModifierState("CapsLock");
    if (flag) {
      document.getElementById("feedback").innerHTML = "CapsLock activated";
    } else {
      document.getElementById("feedback").innerHTML =
        "CapsLock not activated";
    }
  }
</script>
```

Что такое isNaN
- id: sudheerj-js-081
- tags: javascript, what-is-isnan
- level: junior
Функция isNaN() потому что пишет «не определено» вместо «не объявлено» (Chrome)

Что такое глобальные переменные
- id: sudheerj-js-083
- tags: javascript, what-are-global-variables
- level: junior
Глобальные переменные — это переменные, доступные на протяжении всего кода без ограничения области видимости. Ключевое слово `var` используется для объявления локальной переменной, но если его опустить, переменная станет глобальной
```javascript
msg = "Hello"; // var отсутствует, переменная становится глобальной
```

Какие проблемы вызывают глобальные переменные
- id: sudheerj-js-084
- tags: javascript, what-are-the-problems-with-global-variab
- level: junior
Проблема глобальных переменных заключается в конфликте имён переменных локальной и глобальной области видимости. Кроме того, трудно отлаживать и тестировать код, который полагается на глобальные переменные.

Что такое свойство NaN
- id: sudheerj-js-085
- tags: javascript, what-is-nan-property
- level: junior
Свойство NaN — это глобальное свойство, представляющее значение «Не число». То есть оно указывает, что … Когда клик действительно достигает своей цели, или целевого элемента, он должен сначала вызвать событие click для каждого из его родительских элементов, начиная с верхнего — глобального объекта window.  
Следовательно, в потоке событий JavaScript существует три фазы:  
1. Захват события (сверху вниз): событие начинается от окна/документа и спускается по дереву DOM к целевому элементу.  
2. Фаза цели: событие достигает целевого элемента — того элемента, с которым пользователь действительно взаимодействовал.  
3. Всплытие события (снизу вверх): событие затем поднимается обратно от целевого элемента к корню.  

Что такое захват события  
- id: sudheerj-js-088  
- tags: javascript, what-is-event-capturing  
- level: junior  
Захват события — это фаза распространения события, в которой событие сначала перехватывается самым внешним предком, а затем спускается вниз по иерархии DOM, пока не достигнет целевого (внутреннего) элемента.  
Чтобы обрабатывать события во время фазы захвата, необходимо передать true в качестве третьего аргумента. Элементы, такие как document или window.  
По умолчанию обработчики событий в JavaScript вызываются на фазе всплытия, если не указано иное.  
```javascript
<div>
  <button class="child">Hello</button>
</div>

<script>
  const parent = document.querySelector("div");
  const child = document.querySelector(".child");

  // Фаза всплытия (по умолчанию)
  parent.addEventListener("click", function () {
    console.log("Parent");
  });

  child.addEventListener("click", function () {
    console.log("Child");
  });
</script>
//Child
//Parent
```
Здесь сначала событие срабатывает на дочерней кнопке. Затем оно всплывает и вызывает обработчик события родительского `div`.  

Как отправить форму с помощью JavaScript  
- id: sudheerj-js-090  
- tags: javascript, how-do-you-submit-a-form-using-javascrip  
- level: junior  

Вы можете отправить форму с помощью `document.forms[0].submit()`. Вся информация из полей формы отправляется с помощью обработчика события `onsubmit`.  
```javascript
function что-это-разница-между-нативными-объектами
- уровень: младший
Нативные объекты — это объекты, являющиеся частью языка JavaScript, определённые спецификацией ECMAScript. Например, String, Math, RegExp, Object, Function и т.д. — базовые объекты, определённые в спецификации ECMAScript. Хост‑объекты — это объекты, предоставляемые браузером или средой выполнения (Node). Например, window, XmlHttpRequest, DOM‑узлы и т.д. считаются хост‑объектами. Пользовательские объекты — это объекты, определённые в коде JavaScript. Например, объекты User, созданные для информации о профиле.

Какие инструменты или техники используются для отладки кода JavaScript
- id: sudheerj-js-094
- теги: javascript, what-are-the-tools-or-techniques-used-fo
- уровень: младший
Для отладки JavaScript можно использовать следующие инструменты или техники:
1. Chrome DevTools
2. оператор debugger
3. Добрый старый console.log

Каковы плюсы и минусы промисов по сравнению с callback‑функциями
- id: sudheerj-js-095
- теги: javascript, поле ввода:
```javascript
const input = document.querySelector("input");
console.log(input.getAttribute("value")); // Good morning
console.log(input.value); // Good morning
```
И после того как вы измените значение текстового поля на «Good evening», оно будет выглядеть так
```javascript
console.log(input.getAttribute("value")); // Good evening
console.log(input.value); // Good evening
```

Что такое политика одного происхождения
- id: sudheerj-js-097
- tags: javascript, what-is-same-origin-policy
- level: junior
Политика одного происхождения — это правило, которое не позволяет JavaScript выполнять запросы за пределы домена. Происхождение определяется как комбинация схемы URI, имени хоста и номера порта. При включении этой политики предотвращается доступ вредоносного скрипта на одной странице к конфиденциальным данным на другой веб‑странице через Document Object Model (DOM).

Какова цель void 0
- id: sudheerj-js-098
- tags: javascript, what-is-the-purpose-of-void-0
- level: junior
Void(0) в исполняемый байт‑код, когда он собирается запуститься.

Является ли JavaScript регистрозависимым языком
- id: sudheerj-js-100
- tags: javascript, is-javascript-a-case-sensitive-language
- level: junior
Да, JavaScript является регистрозависимым языком. Ключевые слова языка, переменные, имена функций и объектов, а также любые другие идентификаторы всегда должны быть написаны с одинаковым использованием заглавных и строчных букв.

Есть ли какая‑нибудь связь между Java и JavaScript
- id: sudheerj-js-101
- tags: javascript, is-there-any-relation-between-java-and-j
- level: middle
Нет, это полностью разные языки программирования и они не имеют ничего общего. Но оба они являются объектно‑ориентированными языками программирования и, как и многие другие языки, следуют похожему синтаксису базовых конструкций (if, else, for, switch, break, continue и т.д.).

Что такое события
- id: sudheerj-js-102
- tags: javascript, what-are-events
- level: junior
События — это «вещи», которые происходят с элементами HTML. Когда используется JavaScript eventdefault-method
- level: junior
Метод preventDefault() отменяет событие, если оно отменяемо, то есть действие или поведение по умолчанию, связанное с событием, не произойдёт. Например, предотвращение отправки формы при нажатии на кнопку submit и предотвращение открытия URL‑страницы при клике на гиперссылку — типичные случаи использования.
```javascript
document
  .getElementById("link")
  .addEventListener("click", function (event) {
    event.preventDefault();
  });
```
Примечание: помните, что не все события отменяемы.

What is the use of stopPropagation method
- id: sudheerj-js-105
- tags: javascript, what-is-the-use-of-stoppropagation-metho
- level: junior
Метод stopPropagation используется для остановки всплытия события по цепочке. Например, вложенные <div> с методом stopPropagation предотвращают распространение события при клике на вложенный <div>(Div1)
```html
<p>Click DIV1 Element</p>
<div> Изменяется в зависимости от разных браузеров.

Для чего используется setTimeout  
- id: sudheerj-js-108  
- tags: javascript, what-is-the-use-of-settimeout  
- level: junior  

Метод `setTimeout()` используется для вызова функции или оценки выражения после указанного количества миллисекунд. Например, выведем сообщение через 2 секунды, используя метод `setTimeout`:

```javascript
setTimeout(function () {
  console.log("Good morning");
}, 2000);
```

Для чего используется setInterval  
- id: sudheerj-js-109  
- tags: javascript, what-is-the-use-of-setinterval  
- level: junior  

Метод `setInterval()` используется для вызова функции или оценки выражения через указанные интервалы (в миллисекундах). Например, выведем сообщение каждые 2 секунды, используя метод `setInterval`:

```javascript
setInterval(function () {
  console.log("Good morning");
}, 2000);
```

Почему JavaScript считается однопоточным  
- id: sudheerj-js-110  
- tags: javascript, ```javascript
) {
      // Log the field that was changed
      console.log(event.target);
    },
    false
  );
```

Что такое ECMAScript  
- id: sudheerj-js-112  
- tags: javascript, what-is-ecmascript  
- level: junior  
ECMAScript — это язык сценариев, который лежит в основе JavaScript. ECMAScript стандартизирован международной организацией ECMA International в спецификациях ECMA‑262 и ECMA‑402. Первая версия ECMAScript была выпущена в 1997 году.  

Что такое JSON  
- id: sudheerj-js-113  
- tags: javascript, what-is-json  
- level: junior  
JSON (JavaScript Object Notation) — лёгкий формат, используемый для обмена данными. Он основан на подмножестве языка JavaScript в способе построения объектов в JavaScript.  

Каковы правила синтаксиса JSON  
- id: sudheerj-js-114  
- tags: javascript, what-are-the-syntax-rules-of-json  
- level: junior  
Ниже приведён список правил синтаксиса JSON:  
1. Данные представляются в виде пар «имя/значение».  
2. Данные разделяются запятыми.  
3. Фигурные скобки. sudheerj-js-117
- теги: javascript, why-do-you-need-json
- уровень: junior
При обмене данными между браузером и сервером данные могут быть только текстом. Поскольку JSON — это исключительно текст, его можно легко отправлять на сервер и получать с него, а также использовать в качестве формата данных в любом языке программирования.

What are PWAs
- id: sudheerj-js-118
- теги: javascript, what-are-pwas
- уровень: senior
Прогрессивные веб‑приложения (PWA) — это тип мобильного приложения, доставляемого через веб, построенного с использованием общих веб‑технологий, включая HTML, CSS и JavaScript. Эти PWA размещаются на серверах, доступны по URL и индексируются поисковыми системами.

What is the purpose of clearTimeout method
- id: sudheerj-js-119
- теги: javascript, what-is-the-purpose-of-cleartimeout-meth
- уровень: junior
Функция clearTimeout() используется в JavaScript для отмены тайм‑аутa, установленного функцией setTimeout(). Т.е. возвращаемое значение функции setTimeout() хранится в переменной и передаётся в clearTimeout(). . Этот интервал можно очистить с помощью метода clearInterval().
```javascript
<script>
     var msg;
     function greeting() {
        alert('Good morning');
     }
     function start() {
       msg = setInterval(greeting, 3000);

     }

     function stop() {
         clearInterval(msg);
     }
</script>
```

Как перейти на новую страницу в JavaScript
- id: sudheerj-js-121
- tags: javascript, how-do-you-redirect-new-page-in-javascri
- level: middle
В чистом JavaScript можно перенаправить пользователя на новую страницу, используя свойство location объекта window. Синтаксис выглядит следующим образом:
```javascript
function redirect() {
  window.location.href = "newPage.html";
}
```

Как проверить, содержит ли строка подстроку
- id: sudheerj-js-122
- tags: javascript, how-do-you-check-whether-a-string-contai
- level: middle
Есть 3 возможных способа проверить, содержит ли строка подстроку:
1. С использованием includes: ES6 . Потому что JavaScript может быть отключён на стороне клиента.
```javascript
function validateEmail(email) {
  var re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}
```
Вышеуказанное регулярное выражение принимает символы Unicode.

Как получить текущий URL с помощью JavaScript
- id: sudheerj-js-124
- tags: javascript, how-do-you-get-the-current-url-with-java
- level: middle
Вы можете использовать выражение window.location.href для получения полного пути текущего URL и использовать то же выражение для его обновления. Также можно воспользоваться document.URL только для чтения, но это решение имеет проблемы в Firefox.
```javascript
console.log("location.href", window.location.href); // Returns full URL
```

Каковы различные свойства URL объекта location
- id: sudheerj-js-125
- tags: javascript Проверьте, существует ли ключ в объекте  
- уровень: средний  

Вы можете проверить, существует ли ключ в объекте, тремя способами,  

1. Использование оператора **in**: Вы можете использовать оператор **in**, чтобы проверить, существует ли ключ в объекте или нет  
```javascript
"key" in obj;
```  
Если вы хотите проверить, что ключ не существует, не забудьте использовать скобки,  
```javascript
!("key" in obj);
```  

2. Использование метода **hasOwnProperty**: Вы можете использовать **hasOwnProperty**, чтобы конкретно проверить свойства самого объекта (а не унаследованные свойства)  
```javascript
obj.hasOwnProperty("key"); // true
```  

3. Сравнение с **undefined**: Если вы обращаетесь к несуществующему свойству объекта, результат будет `undefined`. Сравните свойства с `undefined`, чтобы определить их наличие.  
```javascript
const user = {
  name: "John",
};

console.log(user.name !== undefined); // true
console.log(user.nickName !== undefined); // false
```  

Как вы перебираете … Также проверьте конструктор  

2. Использование Object.keys (ECMA 5+): можно использовать длину массива ключей объекта вместе с типом конструктора.  
```javascript
Object.keys(obj).length === 0 && obj.constructor === Object; // Поскольку у объекта Date длина 0, также нужно проверять конструктор
```

3. Использование цикла for…in с hasOwnProperty (Pre‑ECMA 5): можно использовать цикл for…in вместе с hasOwnProperty.  
```javascript
function isEmpty(obj) {
  for (var prop in obj) {
    if (obj.hasOwnProperty(prop)) {
      return false;
    }
  }

  return JSON.stringify(obj) === JSON.stringify({});
}
```

Что такое объект arguments  
- id: sudheerj-js-130  
- tags: javascript, what-is-an-arguments-object  
- level: junior  

Объект arguments — это массивоподобный объект, доступный внутри функций, который содержит значения аргументов, переданных функции. Например, посмотрим, как использовать объект arguments внутри функции sum:  
```javascript
function sum() {
  var total = 0;
  for (var i = 0, len = arguments.length; i < len; i++) {
    total += arguments[i];
  }
  return total;
}
``` Плюсы
1. Работает в любой среде
2. Можно использовать управляющие операторы break и continue

Минусы
3. Слишком многословно
4. Императивный стиль
5. Возможны ошибки «off-by-one».

Как отобразить текущую дату в JavaScript
- id: sudheerj-js-133
- tags: javascript, how-do-you-display-the-current-date-in-j
- level: middle
Вы можете использовать `new Date()`, чтобы создать новый объект Date, содержащий текущие дату и время. Например, выведем текущую дату в формате мм/дд/гггг
```javascript
var today = new Date();
var dd = String(today.getDate()).padStart(2, "0");
var mm = String(today.getMonth() + 1).padStart(2, "0"); // Январь — 0!
var yyyy = today.getFullYear();

today = mm + "/" + dd + "/" + yyyy;
document.write(today);
```

Как сравнить два объекта даты
- id: sudheerj-js-134
- tags: javascript, how-do-you-compare-two-date-objects
- level: middle
Вам нужно использовать метод `date.getTime()`, чтобы сравнивать значения Unix‑времени
```javascript
var
``` if (!String.prototype.trim) {
    (function () {
      // Убедитесь, что мы обрезаем BOM и NBSP
      var rtrim = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;
      String.prototype.trim = function () {
        return this.replace(rtrim, "");
      };
    })();
  }

Как добавить пару «ключ‑значение» в JavaScript
- id: sudheerj-js-137
- tags: javascript, how-do-you-add-a-key-value-pair-in-javas
- level: middle
Существует два возможных способа добавить новые свойства к объекту.
Возьмём простой объект, чтобы объяснить эти решения.
```javascript
var object = {
  key1: value1,
  key2: value2,
};
```
1. Использование точечной нотации: этот способ полезен, когда вы знаете имя свойства
   object.key3 = "value3";
2. Использование квадратных скобок: этот способ полезен, когда имя свойства определяется динамически или имя ключа не соответствует правилам JavaScript, например «user-name»
   obj["key3"] = "value3";

Означает ли нотация !-- специальный оператор
- id: ine-strings
- уровень: средний
Вы можете задавать многострочные строковые литералы, используя символ '\n' и затем терминатор строки('').
  ```javascript
  var str = "This is a \n very lengthy \n sentence!";
  console.log(str);
  ```
Но если после символа '\n' есть пробел, возникнут несоответствия отступов.

Что такое модель app shell
- id: sudheerj-js-141
- теги: javascript, what-is-an-app-shell-model
- уровень: младший
Архитектура «оболочки приложения» (или app shell) — один из способов построения прогрессивного веб‑приложения, которое надежно и мгновенно загружается на экраны пользователей, подобно нативным приложениям. Она полезна для быстрого отображения начального HTML без необходимости обращения к сети.

Можем ли мы определять свойства для функций
- id: sudheerj-js-142
- теги: javascript, can-we-define-properties-for-functions
- уровень: средний
Да, мы можем определять свойства для функций, потому что функции также являются объектами.
  ```javascript
  fn = function (x) {
    //Function
  ``` Существует две основные библиотеки полифилов,  
1. **Core.js**: это модульная библиотека JavaScript, используемая для передовых возможностей ECMAScript.  
2. **Polyfill.io**: предоставляет полифилы, необходимые для браузеров.  

**Что такое операторы break и continue**  
- id: sudheerj-js-145  
- tags: javascript, what-are-break-and-continue-statements  
- level: junior  

Оператор **break** используется для «выхода» из цикла, т.е. прерывает цикл и продолжает выполнение кода после цикла.  
```javascript
for (i = 0; i < 10; i++) {
  if (i === 5) {
    break;
  }
  text += "Number: " + i + "<br>";
}
```  

Оператор **continue** используется для «перепрыгивания» одной итерации в цикле, т.е. пропускает текущую итерацию (в цикле), если выполнено указанное условие, и продолжается со следующей итерации.  
```javascript
for (i = 0; i < 10; i++) {
  if (i === 5) {
    continue;
  }
  text += "Number: " + i + "<br>";
}
```  

**Что такое метки в JavaScript**  
- id: bal переменные  
4. Сокращает возможность нежелательных переобъявлений  

Каковы преимущества инициализации переменных  
- id: sudheerj-js-148  
- tags: javascript, what-are-the-benefits-of-initializing-va  
- level: junior  
Рекомендуется инициализировать переменные по следующим причинам:  
1. Делает код чище  
2. Обеспечивает единое место для инициализации переменных  
3. Избегает неопределённых значений в коде  

Каковы рекомендации по созданию новых объектов  
- id: sudheerj-js-149  
- tags: javascript, what-are-the-recommendations-to-create-n  
- level: junior  
Рекомендуется избегать создания новых объектов с помощью new Object(). Вместо этого можно инициализировать значения в зависимости от их типа для создания объектов.  
1. Присваивать {} вместо new Object()  
2. Присваивать "" вместо new String()  
3. Присваивать 0 вместо new Number()  
4. Присваивать false вместо new Boolean()  
5. Присваивать [] вместо new Array()  
6. Присваивать /()/ вместо new RegExp()  
7. Присваивать function (){} вместо new .random() * 10) + 1; // возвращает случайное целое число от 1 до 10
  Math.floor(Math.random() * 100) + 1; // возвращает случайное целое число от 1 до 100
  ```
Примечание: Math.random() возвращает случайное число в диапазоне от 0 (включительно) до 1 (исключительно)

Можете ли вы написать функцию случайных целых чисел, чтобы выводить целые числа в заданном диапазоне
- id: sudheerj-js-152
- tags: javascript, can-you-write-a-random-integers-function
- уровень: junior
Да, вы можете создать правильную случайную функцию, которая будет возвращать случайное число между min и max (включительно)
  ```javascript
  function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  randomInteger(1, 100); // возвращает случайное целое число от 1 до 100
  randomInteger(1, 1000); // возвращает случайное целое число от 1 до 1000
  ```

Что такое tree shaking
- id: sudheerj-js-153
- tags: javascript, what-is-tree-shaking
- уровень: senior
Tree shaking — это форма устранения мёртвого кода. Это означает, что неиспользуемые модули не будут включены в Проблема. Как мы знаем, функция `eval()` используется для выполнения текста как кода. В большинстве случаев её использование не требуется.

Что такое регулярное выражение  
- id: sudheerj-js-156  
- tags: javascript, what-is-a-regular-expression  
- level: junior  
Регулярное выражение — это последовательность символов, образующая шаблон поиска. Вы можете использовать этот шаблон для поиска данных в тексте. С их помощью можно выполнять любые операции поиска и замены текста. Рассмотрим формат синтаксиса:  
```javascript
/pattern/modifiers;
```  
Например, регулярное выражение или шаблон поиска с нечувствительностью к регистру для имени пользователя будет выглядеть так:  
```javascript
/John/i;
```  

Какие методы строк принимают регулярное выражение  
- id: sudheerj-js-157  
- tags: javascript, what-are-the-string-methods-that-accept-  
- level: junior  
Существует шесть методов строк: `search()`, `replace()`, `replaceAll()`, `match()`, `matchAll()` и `split()`.  
Метод `search()` использует выражение для... gular-expression
- уровень: junior
Модификаторы могут использоваться для выполнения нечувствительного к регистру и глобального поиска. Давайте перечислим некоторые модификаторы,
Модификатор Описание
i Выполняет нечувствительное к регистру сопоставление
g Выполняет глобальный поиск, а не останавливается после первого совпадения
m Выполняет многострочное сопоставление
Рассмотрим пример глобального модификатора,
```javascript
var text = "Learn JS one by one";
var pattern = /one/g;
var result = text.match(pattern); // one,one
```

Что такое шаблоны регулярных выражений
- id: sudheerj-js-159
- теги: javascript, what-are-regular-expression-patterns
- уровень: junior
Регулярные выражения предоставляют набор шаблонов для сопоставления символов. По сути они делятся на 3 типа,
1. Скобки: используются для поиска диапазона символов. Например, ниже приведены некоторые варианты использования,
2. [abc]: используется для поиска любого из символов в скобках (a, b, c)
3. [0-9]: используется для поиска любой цифры в скобках
4. (a|b): используется для поиска любого из​ Поиск шаблона в строке
- id: sudheerj-js-161
- tags: javascript, how-do-you-search-a-string-for-a-pattern
- level: middle
Вы можете использовать метод `test()` регулярного выражения для поиска шаблона в строке и получения `true` или `false` в зависимости от результата.
```javascript
var pattern = /you/;
console.log(pattern.test("How are you?")); //true
```

Какова цель метода exec
- id: sudheerj-js-162
- tags: javascript, what-is-the-purpose-of-exec-method
- level: junior
Цель метода `exec` аналогична методу `test`, но он выполняет поиск совпадения в указанной строке и возвращает массив результата или `null` вместо логического значения.
```javascript
var pattern = /you/;
console.log(pattern.exec("How are you?")); //["you", index: 8, input: "How are you?", groups: undefined]
```

Как изменить стиль HTML‑элемента
- id: sudheerj-js-163
- tags: javascript, how-do-you-change-the-style-of-a-html-el
- level: middle
Вы можете мент
- уровень: младший
Инструкция debugger вызывает любую доступную отладочную функцию, например установку точки останова. Если отладочная функция недоступна, эта инструкция не оказывает никакого воздействия. Например, в функции ниже вставлена инструкция debugger. Таким образом, выполнение приостанавливается на инструкции debugger так же, как на точке останова в исходном скрипте.
```javascript
function getProfile() {
  // код находится здесь
  debugger;
  // код находится здесь
}
```

Какова цель точек останова в отладке
- id: sudheerj-js-166
- теги: javascript, what-is-the-purpose-of-breakpoints-in-de
- уровень: младший
Вы можете установить точки останова в коде JavaScript после выполнения инструкции debugger, когда появляется окно отладчика. На каждой точке останова JavaScript прекратит выполнение и позволит вам проверить значения переменных. После проверки значений вы можете возобновить выполнение кода, нажав кнопку «воспроизвести».

Можно ли использовать зарезервированные слова в качестве идентификаторов
- id: .test(
          a
        ) ||
        /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v heerj-js-169
- теги: javascript, how-do-you-detect-a-mobile-browser-witho
- уровень: middle
Вы можете определить мобильные браузеры, просто пройдясь по списку устройств и проверив, совпадает ли строка userAgent с каким‑либо из них. Это альтернативное решение вместо использования RegExp,
  ```javascript
  function detectmob() {
    if (
      navigator.userAgent.match(/Android/i) ||
      navigator.userAgent.match(/webOS/i) ||
      navigator.userAgent.match(/iPhone/i) ||
      navigator.userAgent.match(/iPad/i) ||
      navigator.userAgent.match(/iPod/i) ||
      navigator.userAgent.match(/BlackBerry/i) ||
      navigator.userAgent.match(/Windows Phone/i)
    ) {
      return true;
    } else {
      return false;
    }
  }
  ```

Как получить ширину и высоту изображения с помощью JS
- id: sudheerj-js-170
- теги: javascript, how-do-you-get-the-image-width-and-heigh
- уровень: middle
Вы можете программно получить изображение и проверить его размеры (ширину и высоту) с помощью JavaScript. ```javascript
function httpGetAsync(theUrl, callback) {
  var xmlHttpReq = new XMLHttpRequest();
  xmlHttpReq.onreadystatechange = function () {
    if (xmlHttpReq.readyState == 4 && xmlHttpReq.status == 200)
      callback(xmlHttpReq.responseText);
  };
  xmlHttpReq.open("GET", theUrl, true); // true для асинхронного выполнения
  xmlHttpReq.send(null);
}
```
Сегодня это считается устаревшим, потому что асинхронный вызов fetch (в браузерах после 2016 года) проще и надёжнее.

Как преобразовать дату в другой часовой пояс в JavaScript  
- id: sudheerj-js-173  
- теги: javascript, how-do-you-convert-date-to-another-timez  
- уровень: middle  

Вы можете использовать метод toLocaleString() для преобразования дат из одного часового пояса в другой. Например, преобразуем текущую дату в британскую английскую зону времени следующим образом:

```javascript
console.log(new Date().toLocaleString("en-GB", { timeZone: "UTC" })); //29/06/2019, 09:56:00
```

Какие свойства используются для получения размера? ted ? "Hello, welcome" : "Sorry, you are not authenticated"
  ); // Извините, вы не аутентифицированы
  ```

Can you apply chaining on conditional operator
- id: sudheerj-js-176
- tags: javascript, can-you-apply-chaining-on-conditional-op
- level: middle
Да, вы можете применять цепочку условных операторов, аналогично цепочке `if … else if … else if … else`. Синтаксис будет следующим:
  ```javascript
  function traceValue(someParam) {
    return condition1
      ? value1
      : condition2
      ? value2
      : condition3
      ? value3
      : value4;
  }

  // Вышеуказанный условный оператор эквивалентен:

  function traceValue(someParam) {
    if (condition1) {
      return value1;
    } else if (condition2) {
      return value2;
    } else if (condition3) {
      return value3;
    } else {
      return value4;
    }
  }
  ```

What are the ways to execute javascript after a page load
- id: sudheerj-js-177
- tags: javascript, с единственной копией функции  
Используется в цепочке поиска для разрешения методов, конструкторов и т.д.  
ECMAScript  
Введено в ES6  
Введено в ES5  
Использование  
Часто используется  
Редко используется  

Можете привести пример, когда действительно нужен точка с запятой  
- id: sudheerj-js-179  
- tags: javascript, can-you-give-an-example-of-when-you-real  
- уровень: middle  

Рекомендуется использовать точку с запятой после каждого оператора в JavaScript. Например, в следующем случае (это IIFE = Immediately Invoked Function Expression) во время выполнения возникает ошибка «.. не является функцией» из‑за отсутствующей точки с запятой.  
```javascript
// определить функцию
var fn = (function () {
  //...
})(
  // точка с запятой отсутствует в этой строке

  // затем выполнить некоторый код внутри замыкания
  function () {
    //...
  }
)();
```  
и будет интерпретировано как  
```javascript
var fn = (function () {
  //...
})(function () {
  //...
})();
``` детали изменены.
```javascript
const user = {
  name: "John",
  employment: {
    department: "IT",
  },
};

Object.freeze(user);
user.employment.department = "HR";
```
Примечание: Это вызывает TypeError, если переданный аргумент не является объектом.

Какова цель метода freeze
- id: sudheerj-js-181
- tags: javascript, what-is-the-purpose-of-the-freeze-method
- level: junior

Ниже перечислены основные преимущества использования метода freeze,
1. Он используется для замораживания объектов и массивов.
2. Он используется для создания неизменяемого объекта.

Зачем использовать метод freeze
- id: sudheerj-js-182
- tags: javascript, why-do-i-need-to-use-the-freeze-method
- level: middle

В объектно-ориентированной парадигме существующий API содержит некоторые элементы, которые не предназначены для расширения, изменения или повторного использования за пределами их текущего контекста. Таким образом, он работает как ключевое слово final, используемое в различных языках.

Как определить язык браузера javascript отключён на странице
- id: sudheerj-js-185
- tags: javascript, how-do-you-detect-if-javascript-is-disab
- level: middle
Вы можете использовать тег `<noscript>`, чтобы определить, отключён ли JavaScript. Блок кода внутри `<noscript>` выполняется, когда JavaScript отключён, и обычно используется для отображения альтернативного содержимого, когда страница генерируется без JavaScript.
```javascript
<script type="javascript">
    // Здесь размещается код JS
</script>
<noscript>
    <a href="next_page.html?noJS=true">JavaScript отключён на странице. Пожалуйста, нажмите «Следующая страница»</a>
</noscript>
```

Какие различные операторы поддерживает JavaScript
- id: sudheerj-js-186
- tags: javascript, what-are-various-operators-supported-by-
- level: junior
Оператор способен выполнять манипуляции (математические и логические вычисления) над определённым значением или операндом. Ниже перечислены различные операторы, поддерживаемые JavaScript:
1. Арифметические операторы: включают + (сложение), – (вычитание), * ```javascript
function f(a, b, ...theArgs) {
  // ...
}
```

Для примера возьмём функцию суммы, которая вычисляет результат при динамичном числе параметров,
```javascript
function sum(...args) {
  let total = 0;
  for (const i of args) {
    total += i;
  }
  return total;
}

console.log(sum(1, 2)); //3
console.log(sum(1, 2, 3)); //6
console.log(sum(1, 2, 3, 4)); //10
console.log(sum(1, 2, 3, 4, 5)); //15
```
Примечание: параметр rest был добавлен в ES2015 (ES6).

Что происходит, если использовать параметр rest не как последний аргумент
- id: sudheerj-js-188
- tags: javascript, what-happens-if-you-do-not-use-rest-para
- level: средний
Параметр rest должен быть последним аргументом, так как его задача собрать все оставшиеся аргументы в массив. Например, если определить функцию как ниже, это не имеет смысла и вызовет ошибку.
```javascript
function someFunc(a,…b,c){
  // Ваш код здесь
  return;
}
```

Что такое ... (текст обрезан) Метод t.isFrozen() используется для определения, заморожен объект или нет. Объект считается замороженным, если выполнены все нижеперечисленные условия,
1. Он не расширяемый.
2. Все его свойства неконфигурируемы.
3. Все его свойства данных только для чтения.

Пример использования выглядит так,
```javascript
const object = {
  property: "Welcome JS world",
};
Object.freeze(object);
console.log(Object.isFrozen(object));
```

Как определить, одинаковы ли два значения, используя объект
- id: sudheerj-js-192
- tags: javascript, how-do-you-determine-two-values-same-or-
- уровень: средний

Метод Object.is() определяет, являются ли два значения одним и тем же значением. Например, использование с разными типами значений будет таким,
```javascript
Object.is("hello", "hello"); // true
Object.is(window, window); // true
Object.is([], []); // false
```
Два значения считаются идентичными, если выполнено одно из следующих условий:
1. оба undefined
2. оба null
3. оба true или оба false
4. обе строки of скопировано из исходных объектов. Синтаксис будет выглядеть так,
```javascript
Object.assign(target, ...sources);
```
Возьмём пример с одним исходным и одним целевым объектом,
```javascript
const target = { a: 1, b: 2 };
const source = { b: 3, c: 4 };

const returnedTarget = Object.assign(target, source);

console.log(target); // { a: 1, b: 3, c: 4 }

console.log(returnedTarget); // { a: 1, b: 3, c: 4 }
```
Как видно из приведённого кода, у источника и цели есть общее свойство (b), поэтому его значение было перезаписано.

Какие применения у метода assign
- id: sudheerj-js-195
- теги: javascript, what-are-the-applications-of-the-assign-
- уровень: начинающий
Ниже приведены некоторые основные применения метода Object.assign():
1. Используется для клонирования объекта.
2. Используется для объединения объектов с одинаковыми свойствами.

Что такое прокси‑объект
- id: sudheerj-js-196
- теги: javascript, what-is-a-proxy-object
- уровень: старший
Прокси ```
  p.a = 10;
  p.b = null;

  console.log(p.a, p.b); // 10, null
  console.log("c" in p, p.c); // false, 100
```
В приведённом коде используется обработчик `get`, который определяет поведение прокси при выполнении над ним операции. Такие прокси обычно применяются для следующих сквозных задач:  
1. Ведение журналов (логирование)  
2. Аутентификация или авторизация  
3. Привязка данных и наблюдаемые объекты  
4. Проверка параметров функций  

Примечание: эта возможность была введена в ES6.  

Какова цель метода `seal`  
- id: sudheerj-js-197  
- tags: javascript, what-is-the-purpose-of-the-seal-method  
- level: junior  

Метод `Object.seal()` используется для «запечатывания» объекта: он препятствует добавлению новых свойств и делает все существующие свойства неконфигурируемыми. При этом значения уже существующих свойств всё ещё могут изменяться, если они записываемые. Следующим уровнем неизменяемости является метод `Object.freeze()`. Рассмотрим пример ниже, чтобы лучше понять метод `seal()`. тогда изменения могут быть внесены в существующие свойства объекта.

Как определить, запечатан объект или нет
- id: sudheerj-js-200
- tags: javascript, how-do-you-determine-if-an-object-is-sea
- level: middle
Метод **Object.isSealed()** используется для определения, запечатан объект или нет. Объект считается запечатанным, если выполняются все перечисленные ниже условия:
1. Он не расширяемый.
2. Все его свойства являются неконфигурируемыми.
3. Он не удаляемый (но не обязательно только для записи). Посмотрим это в действии:

```javascript
const object = {
  property: "Hello, Good morning",
};

Object.seal(object); // Используем метод seal() для запечатывания объекта

console.log(Object.isSealed(object)); // проверяем, запечатан ли объект
```

Как получить перечислимые пары «ключ‑значение»
- id: sudheerj-js-201
- tags: javascript, how-do-you-get-enumerable-key-and-value-
- level: middle
Метод **Object.entries()** используется для возврата массива собственных перечислимых свойств заданного объекта. объект
- id: sudheerj-js-203
- tags: javascript, how-can-you-get-the-list-of-keys-of-any-
- level: middle
Вы можете использовать метод `Object.keys()`, который возвращает массив собственных имён свойств заданного объекта в том же порядке, что и при обычном цикле. Например, вы можете получить ключи объекта `user`:

```javascript
const user = {
  name: "John",
  gender: "male",
  age: 40,
};

console.log(Object.keys(user)); //['name', 'gender', 'age']
```

Как создать объект с прототипом
- id: sudheerj-js-204
- tags: javascript, how-do-you-create-an-object-with-a-proto
- level: middle
Метод `Object.create()` используется для создания нового объекта с указанным прототипом и свойствами. То есть он использует существующий объект в качестве прототипа вновь создаваемого объекта. Метод возвращает новый объект с заданным прототипом и свойствами.

```javascript
const user = {
  name: "John",
  printInfo: function () {
``` Хотя ссылки на объекты в WeakSet являются слабой ссылкой, т.е. объект в WeakSet может быть собран сборщиком мусора, если на него нет других ссылок. Другие различия:
1. Set может хранить любые значения, тогда как WeakSet может хранить только объекты.
2. WeakSet не имеет свойства size, в отличие от Set.
3. У WeakSet нет методов, таких как clear, keys, values, entries, forEach.
4. WeakSet не является итерируемым.

Перечислите набор методов, доступных в WeakSet
- id: sudheerj-js-207
- tags: javascript, list-down-the-collection-of-methods-avai
- level: senior
Ниже приведён список методов, доступных в WeakSet,
1. add(value): Новый объект добавляется со значением value.
2. delete(value): Удаляет значение из коллекции.
3. has(value): Возвращает true, если значение присутствует в коллекции, иначе возвращает false.
Посмотрим на работу всех перечисленных методов на примере,
```javascript
var weakSetObject = new WeakSet();
var firstObject = {};
var Разница заключается в том, что ссылки на ключевые объекты в Map являются сильными, тогда как ссылки на ключевые объекты в WeakMap — слабые. То есть ключевой объект в WeakMap может быть собран сборщиком мусора, если на него нет других ссылок. Другие различия:
1. Map может хранить любой тип ключа, тогда как WeakMap может хранить только коллекции ключевых объектов.
2. У WeakMap нет свойства size, в отличие от Map.
3. У WeakMap нет методов, таких как clear, keys, values, entries, forEach.
4. WeakMap не является итерируемым.

Перечислите набор методов, доступных в WeakMap
- id: sudheerj-js-210
- tags: javascript, list-down-the-collection-of-methods-avai
- level: senior
Ниже приведён список методов, доступных в WeakMap:
1. set(key, value): Устанавливает значение для ключа в объекте WeakMap. Возвращает объект WeakMap.
2. delete(key): Удаляет любое значение, связанное с ключом.
3. has(key): Возвращает Boolean, указывающий, было ли значение связано с ключом в объекте WeakMap.
4. get(key): Возвращает значение. уже устарело. Рекомендуется использовать toString() для функций и JSON.stringify() для остальных случаев.
```javascript
function user() {}
console.log(user.toString()); // возвращает "(function user(){})"
```

Как закодировать URL
- id: sudheerj-js-212
- tags: javascript, how-do-you-encode-an-url
- level: middle
Функция encodeURI() используется для кодирования полного URI, содержащего специальные символы, за исключением символов (, / ? : @ & = + $ #).
```javascript
var uri = "https://mozilla.org/?x=шеллы";
var encoded = encodeURI(uri);
console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B
```

Как декодировать URL
- id: sudheerj-js-213
- tags: javascript, how-do-you-decode-an-url
- level: middle
Функция decodeURI() используется для декодирования Uniform Resource Identifier (URI), ранее созданного функцией encodeURI().
```javascript
var uri = "https://mozilla.org/?x=шеллы";
var encoded = encodeURI(uri);
console.log(encoded); // 
``` это наоборот, оценивая тот исходный код в другом участке памяти. Посмотрим пример, чтобы прояснить разницу,
```javascript
var msg = uneval(function greeting() {
  return "Hello, Good morning";
});
var greeting = eval(msg);
greeting(); // returns "Hello, Good morning"
```

Что такое анонимная функция
- id: sudheerj-js-216
- tags: javascript, what-is-an-anonymous-function
- level: junior
Анонимная функция — это функция без имени! Анонимные функции обычно присваиваются переменной или используются в качестве функции обратного вызова. Синтаксис выглядит следующим образом,
```javascript
function (optionalParameters) {
  //do something
}

const myFunction = function(){ //Anonymous function assigned to a variable
  //do something
};

[1, 2, 3].map(function(element){ //Anonymous function used as a callback function
  //do something
});
```
Посмотрим вышеописанную анонимную функцию в примере,
```javascript
var x = ```javascript
,
    set lang(lang) {
      this.language = lang;
    },
  };
  console.log(user.lang); // геттер получает lang как en
  user.lang = "fr";
  console.log(user.lang); // сеттер используется для установки lang как fr
  ```

Как определить свойство в конструкторе Object
- id: sudheerj-js-219
- tags: javascript, how-do-you-define-property-on-object-con
- level: middle

Статический метод `Object.defineProperty()` используется для прямого определения нового свойства в объекте или изменения существующего свойства в объекте и возвращает объект. Рассмотрим пример, чтобы понять, как определить свойство:
```javascript
const newObject = {};

Object.defineProperty(newObject, "newProperty", {
  value: 100,
  writable: false,
});

console.log(newObject.newProperty); // 100

newObject.newProperty = 200; // В строгом режиме генерирует ошибку из‑за свойства writable
```

В чем разница между `get` и `defineProperty`
- id: sudheerj-js-220
- tags: javascript,``` Как добавить геттеры и сеттеры. Например, объект счётчика ниже использует свойства increment, decrement, add и subtract:

```javascript
var obj = { counter: 0 };

// Определяем геттеры
Object.defineProperty(obj, "increment", {
  get: function () {
    this.counter++;
    return this.counter;
  },
});
Object.defineProperty(obj, "decrement", {
  get: function () {
    this.counter--;
    return this.counter;
  },
});

// Определяем сеттеры
Object.defineProperty(obj, "add", {
  set: function (value) {
    this.counter += value;
  },
});
Object.defineProperty(obj, "subtract", {
  set: function (value) {
    this.counter -= value;
  },
});

obj.add = 10;
obj.subtract = 5;
console.log(obj.increment); //6
console.log(obj.decrement); //5
```

Какова цель оператора switch‑case  
- id: sudheerj-js-223  
- теги: javascript, what-is-the-purpose-of-switch-case  
- уровень: junior  
Оператор switch‑case в Элемент необязателен. Если выражение, переданное в switch, не совпадает ни с одним значением case, то будет выполнено выражение в блоке default.  
4. Оператор break используется внутри switch для завершения последовательности операторов.  
5. Оператор break необязателен. Однако, если его опустить, выполнение продолжится в следующем case.

Что такое примитивные типы данных  
- id: sudheerj-js-225  
- tags: javascript, what-are-primitive-data-types  
- level: junior  
Примитивный тип данных — это данные, имеющие примитивное значение (которое не имеет свойств или методов). Существует 7 примитивных типов данных.  
1. строка  
2. число  
3. логический  
4. null  
5. undefined  
6. bigint  
7. symbol  

Какими различными способами можно получить доступ к свойствам объекта  
- id: sudheerj-js-226  
- tags: javascript, what-are-the-different-ways-to-access-ob  
- level: junior  
Существует 3 возможных способа доступа к свойствам объекта.  
1. Дот‑нотация: использует точку для доступа к свойствам  
   objectName.property;  
2. Ниже функция выводит детали ошибки,
```javascript
try {
  greeting("Welcome");
} catch (err) {
  console.log(err.name + "<br>" + err.message);
}
```

Когда возникает синтаксическая ошибка  
- id: sudheerj-js-229  
- tags: javascript, when-do-you-get-a-syntax-error  
- level: middle  

SyntaxError выбрасывается, если попытаться выполнить код с синтаксической ошибкой. Например, отсутствие кавычки в параметре функции ниже вызывает синтаксическую ошибку
```javascript
try {
  eval("greeting('welcome)"); // Отсутствующая кавычка вызовет ошибку
} catch (err) {
  console.log(err.name);
}
```

Какие разные имена ошибок возвращаются объектом error  
- id: sudheerj-js-230  
- tags: javascript, what-are-the-different-error-names-from-  
- level: junior  

Существует 7 различных типов имен ошибок, возвращаемых объектом error:

Имя ошибки  Описание  
AggregateError Ошибка, указывающая, что произошло несколько ошибок  
EvalError   Ошибка, возникшая в функции eval()  
RangeError   Ошибка... и While Loop относится к этой категории.  
2. Выходные управляемые циклы: В этом типе цикла условие проверки тестируется или оценивается в конце тела цикла. То есть тело цикла выполнится как минимум один раз независимо от того, истинно условие или ложно. Например, цикл do‑while относится к этой категории.  

Что такое nodejs  
- id: sudheerj-js-233  
- теги: javascript, what-is-nodejs  
- уровень: junior  
Node.js — это серверная платформа, построенная на JavaScript‑рантайме Chrome, предназначенная для лёгкого создания быстрых и масштабируемых сетевых приложений. Это событийно‑ориентированная, неблокирующая, асинхронная I/O среда, использующая движок V8 от Google и библиотеку libuv.  

Что такое объект Intl  
- id: sudheerj-js-234  
- теги: javascript, what-is-the-intl-object  
- уровень: junior  
Объект Intl — это пространство имён для ECMAScript Internationalization API, которое обеспечивает чувствительное к языку сравнение строк, форматирование чисел, а также форматирование дат и времени. Он предоставляет доступ к нескольким конструкторам и Энце был потреблен).

Как работает синхронная итерация
- id: sudheerj-js-237
- tags: javascript, how-does-synchronous-iteration-works
- level: middle
Синхронная итерация была введена в ES6 и работает с набором компонентов, перечисленных ниже,
Iterable: Это объект, который можно перебрать с помощью метода, ключом которого является Symbol.iterator.
Iterator: Это объект, возвращаемый при вызове [Symbol.iterator]() у итерируемого объекта. Этот объект‑итератор оборачивает каждый перебираемый элемент в объект и возвращает его методом next() по одному.
IteratorResult: Это объект, возвращаемый методом next(). Объект содержит два свойства; свойство value содержит перебираемый элемент, а свойство done определяет, является ли элемент последним.
Давайте продемонстрируем синхронную итерацию с массивом, как показано ниже
```javascript
const iterable = ["one", "two", "three"];
const iterator = iterable[Symbol.iterator]();
console.log(iterator.next()); // { value: 'one', done: ded, они могут обрабатывать несколько операций, выполняющихся в фоновом режиме.

Что такое стек вызовов
- id: sudheerj-js-239
- tags: javascript, what-is-the-call-stack
- level: junior
Стек вызовов — это структура данных для интерпретаторов JavaScript, позволяющая отслеживать вызовы функций (создаёт контекст выполнения) в программе. У него есть два основных действия,
1. Каждый раз, когда вы вызываете функцию для её выполнения, вы помещаете её в стек.
2. Когда выполнение завершено, функция удаляется из стека.
Возьмём пример и его представление состояния в виде диаграммы
```javascript
function hungry() {
  eatFruits();
}
function eatFruits() {
  return "I'm eating fruits";
}

// Invoke the `hungry` function
hungry();
```
Вышеуказанный код обрабатывается в стеке вызовов следующим образом,
3. Добавьте функцию hungry() в список стека вызовов и выполните код.
4. Добавьте функцию eatFruits() в список стека вызовов и выполните код.
5. Удалите eatFruits() приоритет выше, чем у очереди событий.

Что такое декоратор
- id: sudheerj-js-241
- tags: javascript, what-is-a-decorator
- level: junior
Декоратор — это выражение, которое оценивается в функцию и принимает в качестве аргументов цель (target), имя и дескриптор декоратора. При необходимости он может вернуть дескриптор декоратора, который будет установлен на целевом объекте. Давайте определим декоратор admin для класса User во время проектирования,
```javascript
function admin(isAdmin) {
   return function(target) {
       target.isAdmin = isAdmin;
   }
}

@admin(true)
class User() {
}
console.log(User.isAdmin); //true

@admin(false)
class User() {
}
console.log(User.isAdmin); //false
```

Какие свойства у объекта Intl
- id: sudheerj-js-242
- tags: javascript, what-are-the-properties-of-the-intl-obje
- level: junior
Ниже приведён список свойств, доступных в объекте Intl,
1. Collator: это объекты, которые позволяют выполнять сравнение строк с учётом языковых особенностей. Сортировка элементов в массиве  
- id: sudheerj-js-244  
- tags: javascript, how-do-you-sort-elements-in-an-array  
- level: middle  

Метод `sort()` используется для сортировки элементов массива на месте и возвращает отсортированный массив. Сортировка по умолчанию — по возрастанию, основанная на порядке Unicode строк. Пример использования:

```javascript
var months = ["Aug", "Sep", "Jan", "June"];
months.sort();
console.log(months); //  ["Aug", "Jan", "June", "Sep"]
```

Внимание: `sort()` изменяет исходный массив.  

Какова цель `compareFunction` при сортировке массивов  
- id: sudheerj-js-245  
- tags: javascript, what-is-the-purpose-of-comparefunction-w  
- level: junior  

`compareFunction` используется для определения порядка сортировки. Если её не указать, элементы массива преобразуются в строки, а затем сортируются по значению Unicode каждого символа. Рассмотрим пример использования `compareFunction`:

```javascript
let numbers = [1, 2, 5, 3, 4];
``` min.apply(null, arr);
  }
  function findMax(arr) {
    return Math.max.apply(null, arr);
  }

  console.log(findMin(marks));
  console.log(findMax(marks));
  ```

Как найти минимальное и максимальное значения без функций Math
- id: sudheerj-js-248
- tags: javascript, how-do-you-find-the-min-and-max-values-w
- level: middle
Вы можете написать функции, которые перебирают массив, сравнивая каждое значение с текущим минимумом или максимумом, чтобы найти минимальное и максимальное значения. Давайте создадим такие функции для поиска минимума и максимума,
  ```javascript
  var marks = [50, 20, 70, 60, 45, 30];
  function findMin(arr) {
    var length = arr.length;
    var min = Infinity;
    while (length--) {
      if (arr[length] < min) {
        min = arr[length];
      }
    }
    return min;
  }

  function findMax(arr) {
    var length = arr.length;
    var max = -Infinity;
    while (length--) {
      if (arr[length] > max) {
        max = arr[length];
      }
    }
    return Информация о текущем модуле, например URL модуля. В браузерах вы можете получить другие метаданные, чем в NodeJS.
```javascript
<script type="module" src="welcome-module.js"></script>;
console.log(import.meta); // { url: "file:///home/user/welcome-module.js" }
```

Что такое оператор запятой
- id: sudheerj-js-251
- tags: javascript, what-is-the-comma-operator
- level: junior
Оператор запятой используется для последовательного вычисления каждого из своих операндов слева направо и возвращает значение последнего операнда. Это полностью отличается от использования запятой в массивах, объектах и аргументах/параметрах функций. Например, использование для числовых выражений выглядит так:
```javascript
var x = 1;
x = (x++, x);

console.log(x); // 2
```

В чем преимущество оператора запятой
- id: sudheerj-js-252
- tags: javascript, what-is-the-advantage-of-the-comma-opera
- level: junior
Обычно его используют, чтобы включить несколько выражений в одном месте. ```typescript
ction greeting(name: string): string {
    return "Hello, " + name;
  }

  let user = "Sudheer";

  console.log(greeting(user));
```
Метод `greeting` принимает только аргумент типа строка.

Какие различия между JavaScript и TypeScript
- id: sudheerj-js-254
- tags: javascript, what-are-the-differences-between-javascr
- level: junior
Ниже приведён список различий между JavaScript и TypeScript:

| Особенность            | TypeScript                              | JavaScript                |
|------------------------|------------------------------------------|---------------------------|
| Парадигма языка        | Объектно‑ориентированный язык программирования | Мультипарадигменный язык |
| Поддержка типизации    | Поддерживает статическую типизацию       | Динамическая типизация    |
| Модули                 | Поддерживается                           | Не поддерживается         |
| Интерфейсы             | Имеет концепцию интерфейсов               | Не поддерживает интерфейсы|
| Опциональные параметры| Функции поддерживают опциональные параметры| Отсутствует поддержка опциональных параметров у функций |

Какие преимущества TypeScript над JavaScript
- id: sudheerj-js-255
- tags: javascript, what-are-the-advantages-of-typescript-ov
- level: junior
Ниже приведены некоторые преимущества: initObject = { a: "John", b: 50, c: {} };

  console.log(initObject.a); // Джон
  ```

Что такое метод конструктора
- id: sudheerj-js-257
- tags: javascript, what-is-a-constructor-method
- level: junior
Метод конструктора — это специальный метод для создания и инициализации объекта, созданного внутри класса. Если вы не указываете метод конструктора, используется конструктор по умолчанию. Пример использования конструктора приведён ниже,
  ```javascript
  class Employee {
    constructor() {
      this.name = "John";
    }
  }

  var employeeObject = new Employee();

  console.log(employeeObject.name); // Джон
  ```

Что происходит, если написать конструктор более одного раза в классе
- id: sudheerj-js-258
- tags: javascript, what-happens-if-you-write-constructor-mo
- level: middle
"constructor" в классе — это специальный метод, и его следует определять только один раз в классе. Т.е. если вы напишите метод конструктора более одного раза в классе, будет выброшена ошибка SyntaxError. ```
ue) {
      this.area = value;
    }
  }
  ```
Как получить прототип объекта
- id: sudheerj-js-260
- tags: javascript, how-do-you-get-the-prototype-of-an-objec
- level: middle
Вы можете использовать метод `Object.getPrototypeOf(obj)`, который возвращает прототип указанного объекта, т.е. значение внутреннего свойства [[Prototype]]. Если у объекта нет унаследованных свойств, возвращается `null`.
```javascript
const newPrototype = {};
const newObject = Object.create(newPrototype);

console.log(Object.getPrototypeOf(newObject) === newPrototype); // true
```

Что происходит, если передать строку в метод `getPrototype`
- id: sudheerj-js-261
- tags: javascript, what-happens-if-i-pass-string-type-for-g
- level: middle
В ES5 будет выброшено исключение `TypeError`, если параметр `obj` не является объектом. В ES2015 параметр будет приведён к объекту.
```javascript
// ES5
Object.getPrototypeOf("James"); // TypeError: "James" is not an
``` Object.isExtensible(newObject)); //true

Примечание: По умолчанию все объекты расширяемы, т.е. к ним можно добавлять новые свойства или изменять их.

Как предотвратить расширение объекта
- id: sudheerj-js-264
- tags: javascript, how-do-you-prevent-an-object-from-being-
- level: middle

Метод Object.preventExtensions() используется, чтобы запретить добавление новых свойств в объект. Другими словами, он предотвращает дальнейшее расширение объекта. Рассмотрим использование этого свойства,
```javascript
const newObject = {};
Object.preventExtensions(newObject); // НЕ расширяемый

try {
  Object.defineProperty(newObject, "newProperty", {
    // Добавление нового свойства
    value: 100,
  });
} catch (e) {
  console.log(e); // TypeError: Нельзя определить свойство newProperty, объект не расширяемый
}
```

Какими различными способами можно сделать объект нерасширяемым
- id: sudheerj-js-265
- tags: javascript, operty1: {
      value: "John",
      writable: true,
    },
    newProperty2: {},
  });
  ```

Что такое стек MEAN
- id: sudheerj-js-267
- tags: javascript, what-is-the-mean-stack
- уровень: junior
Стек MEAN (MongoDB, Express, AngularJS и Node.js) является самым популярным открытым JavaScript‑технологическим стеком, предназначенным для создания динамических веб‑приложений, где вы можете писать как серверную, так и клиентскую часть веб‑проекта полностью на JavaScript.

Что такое обфускация в JavaScript
- id: sudheerj-js-268
- tags: javascript, what-is-obfuscation-in-javascript
- уровень: junior
Обфускация — это преднамеренное создание обфусцированного JavaScript‑кода (т.е. исходного или машинного кода), который трудно понять человеку. Это похоже на шифрование, но машина может понять код и выполнить его. Рассмотрим функцию ниже до обфускации,
  ```javascript
  function greeting() {
    console.log("Hello, welcome to JS world");
  }
  ``` Таким образом, передача данных между сервером и клиентом будет быстрой.  
2. Она скрывает бизнес‑логику от внешнего мира и защищает код от посторонних.  
3. Обратная инженерия становится чрезвычайно сложной.  
4. Время загрузки будет уменьшено.  

Что такое минификация  
- id: sudheerj-js-270  
- tags: javascript, what-is-minification  
- level: junior  
Минификация — это процесс удаления всех ненужных символов (пробелы удаляются), а переменные переименовываются без изменения их функциональности. Это также вид обфускации.  

Каковы преимущества минификации  
- id: sudheerj-js-271  
- tags: javascript, what-are-the-advantages-of-minification  
- level: junior  
Обычно рекомендуется использовать минификацию для высокой нагрузки и интенсивных требований к ресурсам. Она уменьшает размер файлов со следующими преимуществами:  
1. Сокращает время загрузки веб‑страницы  
2. Снижает расход пропускной способности  

В чем различия между обфускацией и шифрованием  
- id: sudheerj-js-272  
- tags: javascript, Если поле формы пустое, функция должна уведомить и вернуть false, чтобы предотвратить отправку формы. Давайте реализуем вход пользователя в HTML‑форме,
```html
<form name="myForm" onsubmit="return validateForm()" method="post">
  User name:
  <input type="text" name="uname" />
  <input type="submit" value="Submit" />
</form>
```
Валидация при входе пользователя приведена ниже,
```javascript
function validateForm() {
  var x = document.forms["myForm"]["uname"].value;
  if (x == "") {
    alert("The username shouldn't be empty");
    return false;
  }
}
```

Как выполнить валидацию формы без JavaScript
- id: sudheerj-js-275
- tags: javascript, how-do-you-perform-form-validation-witho
- level: middle
Вы можете выполнять валидацию HTML‑формы автоматически без использования JavaScript. Валидация включается с помощью атрибута required, который предотвращает отправку формы, если поле ввода пустое.
```html
<form method="post">
  <input Свойства DOM‑валидации t
- id: sudheerj-js-277
- теги: javascript, what-are-the-available-constraint-valida
- уровень: junior

Ниже приведён список некоторых доступных свойств DOM‑валидации ограничений:
1. validity: предоставляет список булевых свойств, связанных с валидностью элемента ввода.
2. validationMessage: отображает сообщение, когда валидность ложна.
3. willValidate: указывает, будет ли элемент ввода проверяться или нет.

Каковы свойства валидности
- id: sudheerj-js-278
- теги: javascript, what-are-the-validity-properties
- уровень: junior

Свойство validity элемента ввода предоставляет набор свойств, связанных с валидностью данных.
1. customError: возвращает true, если установлено пользовательское сообщение валидности.
2. patternMismatch: возвращает true, если значение элемента не соответствует его атрибуту pattern.
3. rangeOverflow: возвращает true, если значение элемента превышает значение атрибута max.
4. rangeUnderflow: возвращает true, if (document.getElementById("age").validity.rangeOverflow) {
      alert("The mentioned age is not allowed");
    }
  }
  ```

Доступны ли enum'ы в JavaScript
- id: sudheerj-js-280
- tags: javascript, are-enums-available-in-javascript
- level: middle
Нет, JavaScript изначально не поддерживает enum'ы. Однако существуют различные способы имитировать их, хотя они могут не давать полностью эквивалентных решений. Например, можно использовать `freeze` или `seal` для объекта,
  ```javascript
  var DaysEnum = Object.freeze({"monday":1, "tuesday":2, "wednesday":3, ...})
  ```

Что такое enum
- id: sudheerj-js-281
- tags: javascript, what-is-an-enum
- level: junior
Enum — это тип, ограничивающий переменные одним значением из предопределённого набора констант. В JavaScript enum'ов нет, но TypeScript предоставляет встроенную поддержку enum'ов.
  ```javascript
  enum Color {
   RED, GREEN, BLUE
  }
  ```

Как вывести все свойства объекта
- id: sudheerj-js-282
- tags: javascript, ```javascript
iptorsObject.a.enumerable); // true
console.log(descriptorsObject.a.value); // 1
```

Какие атрибуты предоставляет дескриптор свойства  
- id: sudheerj-js-284  
- tags: javascript, what-are-the-attributes-provided-by-a-pr  
- level: junior  

Дескриптор свойства — это запись, которая имеет следующие атрибуты:  
1. **value**: Значение, связанное с свойством.  
2. **writable**: Определяет, может ли значение свойства быть изменено.  
3. **configurable**: Возвращает `true`, если тип этого дескриптора может быть изменён и свойство может быть удалено из соответствующего объекта.  
4. **enumerable**: Определяет, будет ли свойство появляться при перечислении свойств соответствующего объекта.  
5. **set**: Функция, выступающая в роли сеттера для свойства.  
6. **get**: Функция, выступающая в роли геттера для свойства.  

Как расширять классы  
- id: sudheerj-js-285  
- tags: javascript, how-do-you-extend-classes  
- level: middle  

Ключевое слово `extends`. попытки, соответственно. Например, вы можете использовать pushState следующим образом,
```javascript
window.history.pushState("page2", "Title", "/page2.html");
```
Этот механизм используется библиотеками маршрутизации фреймворков, таких как React и Angular, чтобы имитировать поведение многостраничного сайта, хотя они являются SPA (одностраничными приложениями).

Как проверить, содержит ли массив определённое значение
- id: sudheerj-js-287
- tags: javascript, how-do-you-check-whether-or-not-an-array
- level: middle
Метод Array#includes() используется для определения, содержит ли массив определённое значение среди своих элементов, возвращая true или false. Рассмотрим пример поиска элемента (числового и строкового) в массиве.
```javascript
var numericArray = [1, 2, 3, 4];
console.log(numericArray.includes(3)); // true

var stringArray = ["green", "yellow", "blue"];
console.log(stringArray.includes("blue")); // true
```

Как сравнивать скаляр... et-значение-из-get-параметров
- уровень: средний
Объект new URL() принимает строку URL, а свойство searchParams этого объекта можно использовать для доступа к GET‑параметрам.
```javascript
let urlString = "http://www.some-domain.com/about.html?x=1&y=2&z=3"; //window.location.href
let url = new URL(urlString);
let parameterZ = url.searchParams.get("z");
console.log(parameterZ); // 3
```

Как вывести числа с запятыми в качестве разделителей тысяч
- ид: sudheerj-js-290
- теги: javascript, how-do-you-print-numbers-with-commas-as-
- уровень: средний
Можно использовать метод Number.prototype.toLocaleString(), который возвращает строку с языко‑чувствительным представлением, например с разделителем тысяч, валютой и т.п., для данного числа.
```javascript
function convertToThousandFormat(x) {
  return x.toLocaleString(); // 12,345.679
}

console.log(convertToThousandFormat(12345.6789));
```

В чем разница между Java и JavaScript
- ид: Без пространства имён,
```javascript
function func1() {
  console.log("Это первое определение");
}
function func1() {
  console.log("Это второе определение");
}
func1(); // Это второе определение
```
Всегда вызывается второе определение функции. В этом случае пространства имён решат проблему столкновения имён.

Как объявить пространство имён
- id: sudheerj-js-293
- tags: javascript, how-do-you-declare-a-namespace
- level: middle
Хотя в JavaScript нет пространств имён, мы можем использовать объекты, IIFE (Immediately Invoked Function Expression) или let/const для создания пространств имён.
1. Использование литеральной нотации объекта: Обернём переменные и функции в объектный литерал, который будет выступать как пространство имён. После этого к ним можно обращаться через объектную нотацию
```javascript
var namespaceOne = {
    function func1() {
        console.log("Это первое определение");
    }
}
var namespaceTwo = {
    function func1() {
``` ```javascript
efinition");
   };
   myFunction();
 }
 //myFunction(): ReferenceError: myFunction не определена.

 {
   let myFunction = function fun1() {
     console.log("This is a second definition");
   };
   myFunction();
 }
 //myFunction(): ReferenceError: myFunction не определена.
 ```

Как вызвать JavaScript‑код в iframe из родительской страницы  
- id: sudheerj-js-294  
- tags: javascript, how-do-you-invoke-javascript-code-in-an-  
- level: middle  

Изначально iframe необходимо получить либо через `document.getElementBy…`, либо через `window.frames`. Затем свойство `contentWindow` iframe предоставляет доступ к `targetFunction`.

```javascript
document.getElementById("targetFrame").contentWindow.targetFunction();
window.frames[0].frameElement.contentWindow.targetFunction(); // Доступ к iframe таким способом может не работать в последних версиях Chrome и Firefox
```

Как получить смещение часового пояса у объекта `Date`  
- id: sudheerj-js-295  
- tags: javascript, if (filetype == "js") {
      // Внешний JavaScript файл
      var fileReference = document.createElement("script");
      fileReference.setAttribute("type", "text/javascript");
      fileReference.setAttribute("src", filename);
    }
    if (typeof fileReference != "undefined")
      document.getElementsByTagName("head")[0].appendChild(fileReference);
  }
  ```

Какие существуют разные методы поиска HTML‑элементов в DOM
- id: sudheerj-js-297
- tags: javascript, what-are-the-different-methods-to-find-h
- level: junior
Если вы хотите получить доступ к любому элементу на HTML‑странице, сначала необходимо обратиться к объекту document. Затем вы можете использовать любой из перечисленных ниже методов для поиска HTML‑элемента:
1. document.getElementById(id): Находит элемент по Id
2. document.getElementsByTagName(name): Находит элементы по имени тега (возвращает список узлов)
3. document.getElementsByClassName(name): Находит элементы по имени класса (возвращает список узлов)
4. - уровень: младший
V8 — это открытый высокопроизводительный JavaScript‑движок, используемый браузером Google Chrome, написанный на C++. Он также используется в проекте node.js. Он реализует ECMAScript и WebAssembly и работает на Windows 7 и новее, macOS 10.12+, а также в Linux‑системах, использующих процессоры x64, IA‑32, ARM или MIPS. Примечание: его можно запускать автономно или внедрять в любое C++‑приложение.

Почему мы называем JavaScript динамическим языком
- id: sudheerj-js-300
- tags: javascript, why-do-we-call-javascript-as-dynamic-lan
- уровень: средний
JavaScript является слаботипизированным или динамическим языком, потому что переменные в JavaScript не привязаны к какому‑то конкретному типу значения, и любую переменную можно присвоить/переприсвоить значениями всех типов.
  ```javascript
  let age = 50; // age теперь число
  age = "old"; // age теперь строка
  age = true; // age теперь булево значение
  ```

Что такое оператор void
- id: sudheerj-js-301
- tags: javascript, what-is-a-void-operator <body onload="myFunction()"></body>
```

Как создать бесконечный цикл
- id: sudheerj-js-303
- tags: javascript, how-do-you-create-an-infinite-loop
- level: middle
Вы можете создавать бесконечные циклы, используя конструкции for и while без каких‑либо условий. Конструкция for считается более предпочтительной с точки зрения ESLint и инструментов оптимизации кода,
```javascript
for (;;) {}
while (true) {}
```

Зачем нужно избегать оператора with
- id: sudheerj-js-304
- tags: javascript, why-do-you-need-to-avoid-with-statement
- level: junior
Оператор with в JavaScript был задуман как сокращение для многократного доступа к объектам. Он может помочь уменьшить размер файла, избавив от необходимости повторять длинные ссылки на объект, без потери производительности. Рассмотрим пример, где он используется для избежания избыточности при многократном доступе к объекту.
```javascript
a.b.c.greeting = "welcome";
a.b.c.age = 32;
```
Использование with превращает это в: Функция `tTimeout` вызывается. Следовательно, вывод второго цикла: `4 4 4 4`.

В то время как во втором цикле переменная `i` объявлена с помощью ключевого слова `let`, она становится переменной блочной области видимости и получает новое значение (0, 1, 2, 3) на каждой итерации. Следовательно, вывод первого цикла: `0 1 2 3`.

---

## Перечислите некоторые возможности ES6

- id: sudheerj-js-306
- tags: javascript, list-down-some-of-the-features-of-es6
- уровень: middle

Ниже перечислены некоторые новые возможности ES6:

1. Поддержка констант или неизменяемых переменных
2. Поддержка блочной области видимости для переменных, констант и функций
3. Стрелочные функции
4. Параметры по умолчанию
5. Параметры Rest и Spread
6. Шаблонные строки
7. Многострочные строки
8. Деструктурирующее присваивание
9. Улучшенные объектные литералы
10. Промисы
11. Классы
12. Модули

---

## Что такое ES6

- id: sudheerj-js-307
- tags: javascript, what-is-es6
- уровень: junior

ES6 — шестое издание JavaScript. ```javascript
var name = "John";
function myFunc() {
  var name = "Nick";
  var name = "Abraham"; // Переопределено в том же блоке функции
  alert(name); // Abraham
}
myFunc();
alert(name); // John
```

Множественное объявление в блоке с использованием `let` вызывает синтаксическую ошибку,

```javascript
let name = "John";
function myFunc() {
  let name = "Nick";
  let name = "Abraham"; // Uncaught SyntaxError: Identifier 'name' has already been declared
  alert(name);
}

myFunc();
alert(name);
```

---

## Делает ли переменная `const` значение неизменяемым

- id: sudheerj-js-309
- tags: javascript, does-the-const-variable-make-the-value-i
- level: middle

Нет, переменная `const` не делает значение неизменяемым. Но она запрещает последующие присваивания (т.е., вы можете объявить её с присвоением, но позже присвоить другое значение нельзя)

```javascript
const ```javascript
idth * height;
      };
      
      console.log(calculateArea()); //300
```

---  

## Что такое шаблонные литералы  

- id: sudheerj-js-311  
- теги: javascript, what-are-template-literals  
- уровень: junior  

Шаблонные литералы или шаблонные строки — это строковые литералы, позволяющие встраивать выражения. Они заключаются в символ обратной кавычки (`) вместо двойных или одинарных кавычек.  
В ES6 эта возможность позволяет использовать динамические выражения, как показано ниже,  

```javascript
var greeting = `Welcome to JS World, Mr. ${firstName} ${lastName}.`;
```  

В ES5 необходимо разбирать строку так:  

```javascript
var greeting = 'Welcome to JS World, Mr. ' + firstName + ' ' + lastName.;
```  

**Примечание:** С помощью шаблонных литералов можно использовать многострочные строки и интерполяцию строк.  

---  

## Как писать многострочные строки в шаблонных литералах  

- id: sudheerj-js-312  
- теги: javascript, how-do-you-write-multi-line-strings-in-t  
- уровень: isAuthorized ? "submit" : "disabled"}`  
      }`;  
```

Вы можете написать приведённый пример без вложенных шаблонов. Однако вложенный шаблон более компактный и читабельный.

```javascript
// Без вложенных шаблонов
const iconStyles = `icon ${
  isMobilePlatform()
    ? ""
    : user.isAuthorized
    ? "icon-submit"
    : "icon-disabled"
}`;
```

---

## Что такое тегированные шаблоны

- id: sudheerj-js-314
- tags: javascript, what-are-tagged-templates
- level: senior

Тегированные шаблоны – это продвинутая форма шаблонов, где теги позволяют разбирать шаблонные литералы с помощью функции. Функция‑тег принимает первым параметром массив строк, а остальные параметры – выражения. Эта функция также может возвращать преобразованные строки на основе параметров. Рассмотрим применение поведения тегированных шаблонов в наборе профессиональных навыков IT‑специалиста в организации. экспертный разработчик JavaScript
      console.log(output2); // Mr/Ms. Kane is a/an junior developer in JavaScript
      ```

---

## Что такое raw‑строки

- id: sudheerj-js-315
- tags: javascript, what-are-raw-strings
- level: junior

ES6 предоставляет возможность работы с raw‑строками с помощью метода `String.raw()`, который используется для получения необработанной строки шаблонных литералов. Эта функция позволяет получить raw‑строки именно в том виде, в каком они были введены, без обработки escape‑последовательностей. Например, использование выглядит так:

```javascript
var calculationString = String.raw`The sum of numbers is \n${
  1 + 2 + 3 + 4
}!`;
console.log(calculationString); // The sum of numbers is \n10!
```

Если не использовать raw‑строки, последовательность символов новой строки будет обработана, и вывод появится в нескольких строках:

```javascript
var calculationString = `The sum of numbers is \n${1 + 2 + 3 + 4}!`;
console.log(calculationString);
``` .log(name); // Джон
      console.log(age); // 32
      ```

---

## Что такое значения по умолчанию в деструктурирующем присваивании

- id: sudheerj-js-317
- tags: javascript, what-are-default-values-in-destructuring
- level: junior

Переменной можно присвоить значение по умолчанию, когда значение, извлекаемое из массива или объекта, является `undefined` при деструктурирующем присваивании. Это помогает избежать установки значений по умолчанию отдельно для каждого присваивания. Рассмотрим примеры как для массивов, так и для объектов.

**Деструктурирование массивов:**

```javascript
var x, y, z;

[x = 2, y = 4, z = 6] = [10];
console.log(x); // 10
console.log(y); // 4
console.log(z); // 6
```

**Деструктурирование объектов:**

```javascript
var { x = 2, y = 4, z = 6 } = { x: 10 };

console.log(x); // 10
console.log(y); // 4
console.log(z); // 6
```

---

## Как поменять переменные местами при деструктурирующем присваивании

- id: 5
      var x = 10,
        y = 20;
      obj = { x: x, y: y };
      console.log(obj); // {x: 10, y:20}
      ```

---

## Что такое динамические импорты

- id: sudheerj-js-320
- tags: javascript, what-are-dynamic-imports
- level: junior

Динамические импорты с использованием синтаксиса функции `import()` позволяют загружать модули по требованию, используя промисы или синтаксис async/await. В настоящее время эта возможность находится в [stage4 proposal](https://github.com/tc39/proposal-dynamic-import). Основное преимущество динамических импортов — уменьшение размеров наших бандлов, снижения нагрузки/полезной нагрузки запросов и общее улучшение пользовательского опыта.  
Синтаксис динамических импортов выглядит следующим образом:

```javascript
import("./Module").then((Module) => Module.method());
```

---

## Какие сценарии использования динамических импортов

- id: sudheerj-js-321
- tags: javascript, what-are-the-use-cases-for-dynamic-impor
- level: junior

Ниже представлены некоторые варианты использования динамических импортов. Int16Array: массив 16‑битных знаковых целых чисел  
Uint16Array: массив 16‑битных беззнаковых целых чисел  
Int32Array: массив 32‑битных знаковых целых чисел  
Uint32Array: массив 32‑битных беззнаковых целых чисел  
BigInt64Array: массив 64‑битных знаковых BigInt  
BigUint64Array: массив 64‑битных беззнаковых BigInt  
Float16Array: массив 16‑битных чисел с плавающей точкой  
Float32Array: массив 32‑битных чисел с плавающей точкой  
Float64Array: массив 64‑битных чисел с плавающей точкой  

Например, вы можете создать массив 8‑битных знаковых целых чисел следующим образом  

```javascript
const a = new Int8Array();
// Вы можете предварительно выделить n байт
const bytes = 1024;
const a = new Int8Array(bytes);
```

---

## Каковы преимущества загрузчиков модулей

- id: sudheerj-js-323
- tags: javascript, what-are-the-advantages-of-module-loader
- level: junior

Загрузчики модулей предоставляют следующие возможности:

1. Динамическая загрузка
2. Состояние or("sv");
      console.log(list.sort(l10nDE.compare)); // [ "a", "ä", "z" ]
      console.log(list.sort(l10nSV.compare)); // [ "a", "z", "ä" ]
      ```

---

## Что такое оператор for...of

- id: sudheerj-js-325
- tags: javascript, what-is-for-of-statement
- level: junior

Оператор `for...of` создаёт цикл, перебирающий итерируемые объекты или элементы, такие как встроенные `String`, `Array`, объекты, похожие на массив (например, `arguments` или `NodeList`), `TypedArray`, `Map`, `Set` и пользовательские итерируемые структуры. Базовое использование `for...of` для массивов выглядит так:

```javascript
let arrayIterable = [10, 20, 30, 40, 50];

for (let value of arrayIterable) {
  value++;
  console.log(value); // 11 21 31 41 51
}
```

---

## Какой вывод у приведённого ниже массива с оператором spread

- id: sudheerj-js-326
- tags: javascript, what-is-the-output-of-below-spread-opera
- level: junior

```javascript
[..."John Resig"];
```
```
Вывод массива: ['J',
``` В этом случае нет способа, чтобы окно‑отправитель знало, находится ли целевое окно на целевом origin при отправке сообщения. Если целевое окно было перенаправлено на другой origin, то другой origin получит данные. Следовательно, это может привести к уязвимостям XSS.  
```javascript
targetWindow.postMessage(message, "*");
```  

Как избежать получения postMessage от атакующих  
- id: sudheerj-js-329  
- tags: javascript, how-do-you-avoid-receiving-postmessages-  
- level: middle  

Поскольку слушатель обрабатывает любые сообщения, атакующий может обмануть приложение, отправив сообщение с origin атакующего, создавая впечатление, что получатель получил сообщение от реального окна‑отправителя. Вы можете избежать этой проблемы, проверяя origin сообщения на стороне получателя, используя атрибут `message.origin`.  

Например, проверим origin отправителя `http://www.some-sender.com` на стороне получателя `www.some-receiver.com`:  
```javascript
//Listener on``` наш, мы используем механизм обратного вызова, когда postMessage возвращается.

Какова парадигма JavaScript
- id: sudheerj-js-332
- tags: javascript, what-paradigm-is-javascript
- level: middle
JavaScript — это многопарадигменный язык, поддерживающий императивное/процедурное программирование, объектно‑ориентированное программирование и функциональное программирование. JavaScript поддерживает объектно‑ориентированное программирование с прототипным наследованием.

В чем разница между внутренним и внешним JavaScript
- id: sudheerj-js-333
- tags: javascript, what-is-the-difference-between-internal-
- level: junior
Внутренний JavaScript: это исходный код внутри тега script. Внешний JavaScript: исходный код хранится во внешнем файле (с расширением .js) и подключается в теге.

Является ли JavaScript быстрее, чем серверный скрипт
- id: sudheerj-js-334
- tags: javascript, is-javascript-faster-than-server-side-sc
- level: middle
Да, JavaScript быстрее, чем серверные скрипты. Потому что JavaScript является a tor. Этот оператор является немного более быстрым заменителем Math.floor().

Как преобразовать символ в ASCII‑код
- id: sudheerj-js-337
- tags: javascript, how-do-you-convert-character-to-ascii-co
- level: middle
Вы можете использовать метод `String.prototype.charCodeAt()` для преобразования символов строки в ASCII‑числа. Например, найдём ASCII‑код первой буквы строки **'ABC'**:

```javascript
"ABC".charCodeAt(0); // returns 65
```

Метод `String.fromCharCode()` преобразует числа в соответствующие ASCII‑символы:

```javascript
String.fromCharCode(65, 66, 67); // returns 'ABC'
```

Что такое ArrayBuffer
- id: sudheerj-js-338
- tags: javascript, what-is-arraybuffer
- level: junior
Объект `ArrayBuffer` используется для представления общего буфера необработанных бинарных данных фиксированной длины. Вы можете создать его так:

```javascript
let buffer = new ArrayBuffer(16); // create a buffer of length 16
alert(buffer.byteLength); // 16
```

Чтобы работать с `ArrayBuffer`, мы Объект для пользовательских исключений. Синтаксис объекта ошибки выглядит следующим образом,

```javascript
new Error([message[, fileName[, lineNumber]]])
```

Вы можете бросать пользовательские исключения или ошибки, используя объект Error в блоке try...catch, как показано ниже,

```javascript
try {
  if (withdraw > balance)
    throw new Error("Oops! You don't have enough balance");
} catch (e) {
  console.log(e.name + ": " + e.message);
}
```

---

## Какова цель объекта EvalError

- id: sudheerj-js-341
- tags: javascript, what-is-the-purpose-of-evalerror-object
- level: junior

Объект EvalError указывает на ошибку, связанную с глобальной функцией `eval()`. Хотя это исключение больше не генерируется JavaScript, объект EvalError сохраняется для совместимости. Синтаксис этого выражения выглядит следующим образом,

```javascript
new EvalError([message[, fileName[, lineNumber]]])
```

Вы можете vascript
      if (someCondition) {
        function f() {}
      }
      f(); // ReferenceError: f is not defined
      ```

Таким образом, ошибки из указанных выше случаев помогают избежать ошибок в средах разработки/продакшна.

---

## Все ли объекты имеют прототипы

- id: sudheerj-js-343
- tags: javascript, do-all-objects-have-prototypes
- level: middle

Нет. Все объекты имеют прототипы, за исключением двух случаев:
 * **Object.prototype** сам по себе — это базовый объект в цепочке прототипов, и **его прототип** — `null`.
 * **Объекты, созданные с помощью** `**Object.create(null)**` — они намеренно создаются без прототипа, поэтому они не наследуют `Object.prototype`.

Все остальные стандартные объекты имеют прототип.

---

## В чём разница между параметром и аргументом

- id: sudheerj-js-344
- tags: javascript, what-is-the-difference-between-a-paramet
- level: junior

Параметр — это имя переменной в определении функции, тогда как элемент существует)

---

## Как объединить два или более массивов

- id: sudheerj-js-346
- tags: javascript, how-do-you-combine-two-or-more-arrays
- level: middle

Метод `concat()` используется для объединения двух или более массивов, возвращая новый массив, содержащий все элементы. Синтаксис будет следующим:

```javascript
array1.concat(array2, array3, ..., arrayX)
```

Возьмём пример конкатенации массивов овощей и фруктов:

```javascript
var veggies = ["Tomato", "Carrot", "Cabbage"];
var fruits = ["Apple", "Orange", "Pears"];
var veggiesAndFruits = veggies.concat(fruits);
console.log(veggiesAndFruits); // Tomato, Carrot, Cabbage, Apple, Orange, Pears
```

---

## В чём разница между поверхностным и глубоким копированием

- id: sudheerj-js-347
- tags: javascript, what-is-the-difference-between-shallow-a
- level: senior

Существует два способа копировать объект,

**Поверхностное** e поля. Глубокое копирование происходит, когда объект копируется вместе с объектами, на которые он ссылается.

**Пример**

```javascript
var empDetails = {
  name: "John",
  age: 25,
  expertise: "Software Developer",
};
```

Создайте глубокую копию, используя свойства оригинального объекта в новой переменной

```javascript
var empDetailsDeepCopy = {
  name: empDetails.name,
  age: empDetails.age,
  expertise: empDetails.expertise,
};
```

Теперь, если изменить `empDetailsDeepCopy.name`, это повлияет только на `empDetailsDeepCopy` и не затронет `empDetails`.

## Как создать определённое количество копий строки

- id: sudheerj-js-348
- tags: javascript, how-do-you-create-specific-number-of-cop
- level: middle

Метод `repeat()` используется для создания и возврата новой строки, содержащей указанное количество копий исходной строки, вызывавшей метод, объединённых вместе. g в начале или конце

- id: sudheerj-js-350
- tags: javascript, how-do-you-trim-a-string-at-the-beginnin
- level: middle

Метод `trim` прототипа строки используется для обрезки с обеих сторон строки. Но если нужно обрезать исключительно в начале или в конце строки, можно использовать методы `trimStart/trimLeft` и `trimEnd/trimRight`. Рассмотрим пример этих методов на приветственном сообщении,

      ```javascript
      var greeting = "   Hello, Goodmorning!   ";

      console.log(greeting); // "   Hello, Goodmorning!   "
      console.log(greeting.trimStart()); // "Hello, Goodmorning!   "
      console.log(greeting.trimLeft()); // "Hello, Goodmorning!   "

      console.log(greeting.trimEnd()); // "   Hello, Goodmorning!"
      console.log(greeting.trimRight()); // "   Hello, Goodmorning!"
      ```

---

## Какой будет вывод следующего console‑выражения с унарным оператором

- id: sudheerj-js-351
- tags: javascript, or свойства из разных источников в одну цель.

---

## Пример миксина с использованием композиции объектов

- id: sudheerj-js-353
- tags: javascript, mixin-example-using-object-composition
- level: middle

```javascript
// Определяем миксин
const canEat = {
  eat() {
    console.log("Eating...");
  }
};

const canWalk = {
  walk() {
    console.log("Walking...");
  }
};

const canRead = {
  read() {
    console.log("Reading...");
  }
};

// Создаём класс
class Person {
  constructor(name) {
    this.name = name;
  }
}

// Применяем миксины
Object.assign(Person.prototype, canEat, canWalk, canRead);

// Используем
const person = new Person("Sudheer");
person.eat();  // Output: Eating...
person.walk(); // Output: Walking...
person.read(); // Output: Reading...
```

Преимущества
- id: sudheerj-js-354
- tags: javascript, benefits
- level: middle
- Избегает глубоких иерархий наследования
- Поощряет Асинхронные функции‑thunk полезны для выполнения сетевых запросов. Рассмотрим пример сетевых запросов:

```javascript
function fetchData(fn) {
  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => response.json())
    .then((json) => fn(json));
}

const asyncThunk = function () {
  return fetchData(function getData(data) {
    console.log(data);
  });
};

asyncThunk();
```

Функция `getData` не будет вызвана сразу, а будет выполнена только тогда, когда данные станут доступны с конечной точки API. Функция `setTimeout` также используется для того, чтобы наш код стал асинхронным. Лучший реальный пример – библиотека управления состоянием Redux, где асинхронные thunk‑ы используют для задержки отправки действий.

Какой будет вывод у следующих вызовов функций  
- id: sudheerj-js-357  
- tags: javascript, what‑is‑the‑output‑of‑below‑function‑cal  
- level: junior  

Фрагмент кода:

```javascript
const circle = {
  radius: 20,
  diameter() {
``` ith, который в нашем случае является пустой строкой.
```javascript
function remove_linebreaks( var message ) {
    return message.replace( /[\r\n]+/gm, "" );
}
```
В приведённом выражении g и m означают глобальный и многострочный флаги.

В чём разница между reflow и repaint
- id: sudheerj-js-359
- tags: javascript, what-is-the-difference-between-reflow-an
- level: junior
Перерисовка (repaint) происходит, когда вносятся изменения, влияющие на видимость элемента, но не на его макет. Примерами являются outline, visibility или цвет фона. Reflow включает изменения, которые влияют на макет части страницы (или всей страницы). Изменение размера окна браузера, смена шрифта, изменение содержимого (например, пользователь вводит текст), использование JavaScript‑методов, связанных с вычисленными стилями, добавление или удаление элементов из DOM и изменение классов элемента — это лишь некоторые из действий, которые могут вызвать reflow. Reflow элемента вызывает последующий reflow всех дочерних и o
- уровень: junior
Если добавить унарный оператор (+) перед ложными значениями (null, undefined, NaN, false, ""), то ложное значение преобразуется в числовое значение 0. Выведем их в консоль браузера следующим образом,
  ```javascript
  console.log(+null); // 0
  console.log(+undefined); // NaN
  console.log(+false); // 0
  console.log(+NaN); // NaN
  console.log(+""); // 0
  ```

Как создать строку self, используя специальные символы
- id: sudheerj-js-363
- теги: javascript, how-do-you-create-self-string-using-spec
- уровень: middle
Строка self может быть сформирована комбинацией символов []()!+. Нужно запомнить следующие правила для получения этого шаблона.
1. Поскольку массивы являются истинными значениями, отрицание массивов даёт false: ![] === false
2. Согласно правилам приведения типов JavaScript, сложение массивов приводит их к строке: [] + [] === ""
3. Добавление унарного + перед массивом преобразует массив в false, отрицание сделает его true и, наконец, преобразование... Он удаляет все ложные значения (0, undefined, null, false и "") из массива.  
```javascript
const myArray = [false, null, 1, 5, undefined];
myArray.filter(Boolean); // [1, 5] // то же самое, что myArray.filter(x => x);
```

Как получить уникальные значения массива  
- id: sudheerj-js-365  
- tags: javascript, how-do-you-get-unique-values-of-an-array  
- level: middle  
Вы можете получить уникальные значения массива, используя комбинацию `Set` и оператора распространения (`...`).  
```javascript
console.log([...new Set([1, 2, 4, 4, 3])]); // [1, 2, 4, 3]
```

Что такое псевдонимы деструктуризации  
- id: sudheerj-js-366  
- tags: javascript, what-is-destructuring-aliases  
- level: junior  
Иногда необходимо получить переменную из деструктуризации с именем, отличным от имени свойства. В этом случае используется синтаксис `: новоеИмя` для указания имени переменной. Этот процесс называется псевдонимами деструктуризации.  
```javascript
const obj = { x: 1 };
// Получаем obj.x как { otherName }
``` Установить длину в ноль.
```javascript
let cities = ["Singapore", "Delhi", "London"];
cities.length = 0; // cities becomes []
```

Как округлить числа до определённого количества знаков после запятой
- id: sudheerj-js-369
- tags: javascript, how-do-you-round-numbers-to-certain-deci
- level: middle
Вы можете округлять числа до определённого количества знаков после запятой, используя метод toFixed из нативного JavaScript.
```javascript
let pie = 3.141592653;
pie = pie.toFixed(3); // 3.142
```

Какой самый простой способ преобразовать массив в объект
- id: sudheerj-js-370
- tags: javascript, what-is-the-easiest-way-to-convert-an-ar
- level: junior
Вы можете преобразовать массив в объект с теми же данными, используя оператор spread (...).
```javascript
var fruits = ["banana", "apple", "orange", "watermelon"];
var fruitsObject = { ...fruits };
console.log(fruitsObject); // {0: "banana", 1: "apple", 2: "orange", 3: "watermelon"}
```

Как создать массив с некоторыми данными
- id: sudheerj-js-371 gs: javascript, возможно-ли-добавить-css-к-сообщениям-консоли
- уровень: средний
Да, вы можете применять стили CSS к сообщениям консоли так же, как к HTML‑тексту на веб‑странице.
```javascript
console.log(
  "%c The text has blue color, with large font and red background",
  "color: blue; font-size: x-large; background: red"
);
```
Текст будет отображён как ниже,
Примечание: все стили CSS могут быть применены к сообщениям консоли.

Какова цель метода dir объекта console
- id: sudheerj-js-374
- tags: javascript, what-is-the-purpose-of-dir-method-of-con
- уровень: младший
console.dir() используется для отображения интерактивного списка свойств указанного JavaScript‑объекта в виде JSON.
```javascript
const user = { name: "John", id: 1, city: "Delhi" };
console.dir(user);
```
Объект user отображён в представлении JSON

Можно ли отлаживать HTML‑элементы в консоли
- id: sudheerj-js-375
- tags: javascript, ipt, как‑проверить‑что‑аргумент‑является‑a‑
- уровень: средний
Комбинация методов IsNaN и isFinite используется для подтверждения, является ли аргумент числом или нет.
```javascript
function isNumber(n) {
  return !isNaN(parseFloat(n)) && isFinite(n);
}
```

Как создать кнопку копирования в буфер обмена
- id: sudheerj-js-378
- теги: javascript, how-do-you-create-copy-to-clipboard-butt
- уровень: средний
Необходимо выбрать содержимое (используя метод .select()) элемента ввода и выполнить команду копирования с помощью execCommand (например, execCommand('copy')). Вы также можете выполнять другие системные команды, такие как вырезать и вставлять.
```javascript
document.querySelector("#copy-button").onclick = function () {
  // Выбрать содержимое
  document.querySelector("#copy-input").select();
  // Копировать в буфер обмена
  document.execCommand("copy");
};
```

Какое сочетание клавиш для получения метки времени
- id: sudheerj-js-379
- теги: javascript, ```javascript
const multiDimensionalArr = [
  11,
  [22, 33],
  [44, [55, 66, [77, [88]], 99]],
];
const flatArr = flattenMultiArray(multiDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
```
Также можно использовать метод `flat` массива.
```javascript
const arr = [1, [2, 3], 4, 5, [6, 7]];
const fllattenArr = arr.flat(); // [1, 2, 3, 4, 5, 6, 7]

// И для многомерных массивов
const multiDimensionalArr = [
  11,
  [22, 33],
  [44, [55, 66, [77, [88]], 99]],
];
const oneStepFlat = multiDimensionalArr.flat(1); // [11, 22, 33, 44, [55, 66, [77, [88]], 99]]
const towStep = multiDimensionalArr.flat(2); // [11, 22, 33, 44, 55, 66, [77, [88]], 99]
const fullyFlatArray = multiDimensionalArr.flat(Infinity); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
```

Как выполнить проверку множества условий самым простым способом  
- id: sudheerj-js-381  
- tags: javascript, what-is-the-easiest-multi-condition-chec  
- level: junior  
Можно использовать `indexOf` для сравнения ввода с несколькими значениями вместо проверки каждого отдельно. ```javascript
e.log("Clicked browser back button");
    box.style.backgroundColor = "white";
  });

  const box = document.getElementById("div");

  box.addEventListener("click", () => {
    box.style.backgroundColor = "blue";
    window.history.pushState({}, null, null);
  });
```
В приведённом выше коде при щелчке по элементу `box` его фон становится синим, а при нажатии кнопки «назад» в браузере — используется обработчик события `popstate` — цвет фона меняется обратно на белый. Свойство `state` события `popstate` содержит копию объекта состояния записи истории.

Как отключить правый клик на веб‑странице
- id: sudheerj-js-383
- tags: javascript, how-do-you-disable-right-click-in-the-we
- level: middle  
Отключить правый клик на странице можно, возвращая `false` из атрибута `oncontextmenu` у элемента `body`.

```html
<body oncontextmenu="return false;"></body>
```

Что такое объект‑обёртки (wrapper objects)
- id: sudheerj-js-384
- tags: javascript, what-are-wrapper-objects
- level: e веб-страница.

Какие существуют различные способы работы с асинхронным кодом
- id: sudheerj-js-386
- tags: javascript, what-are-the-different-ways-to-deal-with
- level: junior
Ниже перечислены разные способы работы с асинхронным кодом.
1. Обратные вызовы (Callbacks)
2. Промиссы (Promises)
3. Async/await
4. Сторонние библиотеки, такие как async.js, bluebird и др.

Как отменить запрос fetch
- id: sudheerj-js-387
- tags: javascript, how-to-cancel-a-fetch-request
- level: middle
До нескольких дней назад одним из недостатков нативных промиссов было отсутствие прямого способа отменить запрос fetch. Но новый AbortController из спецификации JS позволяет использовать сигнал для прерывания одного или нескольких вызовов fetch. Основной порядок отмены запроса fetch выглядит так:
1. Создать экземпляр AbortController
2. Получить свойство signal экземпляра и передать его в качестве опции fetch signal
3. Вызвать метод abort у AbortController, чтобы отменить все fetch‑запросы, использующие этот сигнал. Например, передавая тот же Распознавание (асинхронное распознавание речи или Speech-to-Text): Оно предоставляет возможность распознавать голосовой контекст из аудиовхода и реагировать соответственно. Доступ осуществляется через интерфейс SpeechRecognition. Пример ниже показывает, как использовать этот API для получения текста из речи,
  window.SpeechRecognition =
window.webkitSpeechRecognition || window.SpeechRecognition; // webkitSpeechRecognition для Chrome и SpeechRecognition для Firefox
const recognition = new window.SpeechRecognition();
recognition.onresult = (event) => {
// тип SpeechRecognitionEvent
const speechToText = event.results[0][0].transcript;
console.log(speechToText);
};
recognition.start();
В этом API браузер запросит у вас разрешение на использование микрофона.
2. SpeechSynthesis (Text-to-Speech): Он предоставляет возможность преобразовывать текст в речь. Доступ осуществляется через интерфейс SpeechSynthesis. Например, ниже приведён код, используемый для получения голоса/речи из текста,
  if происходит, когда задержка больше 2147483647 или меньше 1. Лучший пример, объясняющий это поведение ограничения таймаутов, — порядок кода ниже.  
```javascript
function runMeFirst() {
  console.log("My script is initialized");
}
setTimeout(runMeFirst, 0);
console.log("Script loaded");
```  
и вывод будет в  
```cmd
Script loaded
My script is initialized
```  
Если не использовать setTimeout, порядок сообщений будет последовательным.  
```javascript
function runMeFirst() {
  console.log("My script is initialized");
}
runMeFirst();
console.log("Script loaded");
```  
а вывод будет:  
```cmd
My script is initialized
Script loaded
```  

Как реализовать нулевой таймаут в современных браузерах  
- id: sudheerj-js-390  
- tags: javascript, how-do-you-implement-zero-timeout-in-mod  
- level: middle  

Нельзя использовать setTimeout(fn, 0) для немедленного выполнения кода из‑за минимальной задержки, превышающей 0 мс. Но можно воспользоваться window.postMessage(). тик события цикла. Микрозадачи выполняются после завершения текущей задачи и до запуска любых новых задач (макрозадач). Это обеспечивает быстрый и предсказуемый цикл обновления.  
Распространённые источники микрозадач, помещаемых в очередь микрозадач, включают:  
1. **Promises**: Когда промис переходит в состояние выполнено или отклонено, его колбэки `.then()`, `.catch()` и `.finally()` помещаются в очередь микрозадач.  
   ```javascript
   Promise.resolve().then(() => {
     console.log('Microtask from a Promise');
   });
   ```  
2. **queueMicrotask()**:  
   Метод, который явно планирует функцию для выполнения в очереди микрозадач.  
   ```javascript
   queueMicrotask(() => {
     console.log('Microtask from  queueMicrotask');
   });
   ```  
3. **Callback‑и MutationObserver**:  
   Наблюдатели изменений в DOM и вызывают колбэк в виде микрозадачи.  
   ```javascript
   const observer = new MutationObserver(() => {
     console.log('Microtask from MutationObserver');
   })
   observer.observe(document.body, ...);
   ``` В серверных JavaScript‑приложениях и отвечает за обработку событий, происходящих в среде выполнения Node.js, таких как ввод/вывод файлов, сетевой ввод/вывод и другие асинхронные действия.

Какова цель функции queueMicrotask  
- id: sudheerj-js-394  
- tags: javascript, what-is-the-purpose-of-queuemicrotask  
- level: senior  

Функция queueMicrotask используется для планирования микрозадачи — функции, которая будет выполнена асинхронно в очереди микрозадач. Цель queueMicrotask состоит в том, чтобы гарантировать выполнение функции после завершения текущей задачи, но до того, как браузер выполнит рендеринг или обработает пользовательские события.

Пример:
```javascript
console.log("Start"); //1

queueMicrotask(() => {
  console.log("Inside microtask"); // 3
});

console.log("End"); //2
```

Используя queueMicrotask, вы можете гарантировать, что определённые задачи или обратные вызовы будут выполнены как можно раньше в процессе цикла событий JavaScript, что делает её полезной для выполнения работы. ```
vascript
 var customLibrary: any;
```

Что такое различия между промисами и наблюдаемыми
- id: sudheerj-js-396
- теги: javascript, what-are-the-differences-between-promise
- уровень: senior
Некоторые основные различия в табличной форме
Промисы
Наблюдаемые
Эмиттирует только одно значение за раз
Эмиттирует несколько значений за период времени (поток значений от 0 до множественного)
Жадный по своей природе; вызывается сразу
Ленивый по своей природе; требует подписки для активации
Промис всегда асинхронен, даже если сразу выполнен
Наблюдаемый может быть как синхронным, так и асинхронным
Не предоставляет операторов
Предоставляет операторы, такие как map, forEach, filter, reduce, retry и retryWhen и т.п.
Нельзя отменить
Отменяется с помощью метода unsubscribe()
Что такое heap
- id: sudheerj-js-397
- теги: javascript, what-is-heap
- уровень: junior
Heap (или память кучи) — это область памяти, где хранятся объекты при объявлении переменных. то есть, это... Объекты promise обрабатываются до очереди обратных вызовов. Очередь микрозадач обрабатывается до следующего рендеринга и отрисовки. Но если эти микрозадачи работают длительное время, это приводит к ухудшению визуального качества.

В чем разница между shim и polyfill
- id: sudheerj-js-400
- tags: javascript, what-is-the-difference-between-shim-and-
- level: senior
Shim — это библиотека, которая вводит новый API в старую среду, используя только возможности этой среды. Она не обязательно ограничивается веб‑приложением. Например, es5-shim.js используется для эмуляции функций ES5 в старых браузерах (в основном до IE9). Polyfill же представляет собой фрагмент кода (или плагин), который предоставляет технологию, которую вы, разработчик, ожидаете, что браузер будет поддерживать нативно. Проще говоря, polyfill — это shim для API браузера.

Как определить примитивный или непримитивный тип значения
- id: sudheerj-js-401
- tags: javascript, how-do-you-detect-primitive-or-non-primi
- level: целевое окружение (используя @babel/polyfill)  
3. Трансформации исходного кода (или codemods)  

Является ли Node.js полностью однопоточным  
- id: sudheerj-js-403  
- tags: javascript, is-node-js-completely-single-threaded  
- level: middle  
Node является однопоточным, но некоторые функции, включённые в стандартную библиотеку Node.js (например, функции модуля fs), не являются однопоточными. То есть их логика выполняется вне единственного потока Node.js для повышения скорости и производительности программы.  

Каковы распространённые сценарии использования observables  
- id: sudheerj-js-404  
- tags: javascript, what-are-the-common-use-cases-of-observa  
- level: senior  
Некоторые из наиболее распространённых сценариев использования observables — веб‑сокеты с push‑уведомлениями, изменения пользовательского ввода, повторяющиеся интервалы и т.д.  

Что такое RxJS  
- id: sudheerj-js-405  
- tags: javascript, what-is-rxjs  
- level: senior  
RxJS (Reactive Extensions for JavaScript) — это библиотека для реализации реактивного программирования с использованием observables, которая упрощает... return a;
   };
 }
 console.log(createFunction()()); // 200
 ```

Что такое условие короткого замыкания
- id: sudheerj-js-407
- tags: javascript, what-is-a-short-circuit-condition
- level: junior
Условия короткого замыкания предназначены для компактного написания простых операторов if. Продемонстрируем ситуацию на примере. Если вы хотите войти в портал с условием аутентификации, выражение будет выглядеть так,
 ```javascript
 if (authenticate) {
   loginToPorta();
 }
 ```
Поскольку логические операторы JavaScript оцениваются слева направо, вышеупомянутое выражение можно упростить, используя логический оператор &&:
 ```javascript
 authenticate && loginToPorta();
 ```

Что является самым простым способом изменить размер массива
- id: sudheerj-js-408
- tags: javascript, what-is-the-easiest-way-to-resize-an-arr
- level: junior
Свойство length массива полезно для быстрого изменения его размера или очистки. Давайте применим свойство length к массиву чисел, чтобы изменить количество элементов. rvables еще не являются частью языка JavaScript, но их планируют добавить в язык.

В чем разница между объявлением функции и объявлением класса
- id: sudheerj-js-410
- tags: javascript, what-is-the-difference-between-function-
- level: junior
Основное различие между объявлением функции и объявлением класса — это всплытие (hoisting). Объявления функций поднимаются, а объявления классов — нет.
Классы:
```javascript
const user = new User(); // ReferenceError

class User {}
```
Конструктор‑функция:
```javascript
const user = new User(); // No error

function User() {}
```

Что такое async‑функция
- id: sudheerj-js-411
- tags: javascript, what-is-an-async-function
- level: junior
Async‑функция — это функция, объявленная с ключевым словом async, которое позволяет писать асинхронный, основанный на промисах, код более чисто, избегая цепочек промисов. Такие функции могут содержать ноль или более выражений await. row new Error("error");
 });
 ```
Но существует много современных JavaScript‑окружений, которые не выводят ошибки. Эту проблему можно решить различными способами,
1. Добавить блок catch в конец каждой цепочки: Вы можете добавить блок catch в конец каждой из ваших цепочек промисов
  ```javascript
Promise.resolve("promised value")
  .then(function () {
    throw new Error("error");
  })
  .catch(function (error) {
    console.error(error.stack);
  });
```
Однако это довольно трудоёмко писать для каждой цепочки промисов и получается избыточно.
2. Добавить метод done: Вы можете заменить блоки then и catch из первого решения методом done
  ```javascript
Promise.resolve("promised value").done(function () {
  throw new Error("error");
});
```
Предположим, что вы хотите получить данные через HTTP, а затем выполнить асинхронную обработку полученных данных. Вы можете написать блок done следующим образом,
    ```javascript
    getDataFromHttp()
      .then(function (result) {
        return d: sudheerj-js-413
- теги: javascript, what-is-deno
- уровень: junior
Deno — простой, современный и безопасный runtime для JavaScript и TypeScript, использующий движок V8 и язык программирования Rust. Он решает присущие проблемы Node.js и был официально выпущен в мае 2018 года. В отличие от Node.js, Deno по умолчанию исполняет код в песочнице, что означает отсутствие доступа к следующим областям:
1. Файловой системе
2. Сети
3. Выполнению других скриптов
4. Переменным окружения

Как сделать объект итерируемым в JavaScript
- id: sudheerj-js-414
- теги: javascript, how-do-you-make-an-object-iterable-in-ja
- уровень: middle
По умолчанию обычные объекты не являются итерируемыми. Но вы можете сделать объект итерируемым, определив свойство Symbol.iterator.
Продемонстрируем это на примере,
```javascript
 const collection = {
   one: 1,
   two: 2,
   three: 3,
   [Symbol.iterator]() {
     const values = Object.keys(this);
     let i = 0;
``` ```
// {value: undefined, done: true}
```

Что такое правильный хвостовой вызов
- id: sudheerj-js-415
- tags: javascript, what-is-a-proper-tail-call
- level: senior

Сначала нам следует разобраться, что такое хвостовой вызов, прежде чем говорить о «правильном хвостовом вызове». Хвостовой вызов — это подпрограмма или вызов функции, выполненный как финальное действие вызывающей функции. Правильный хвостовой вызов (PTC) — это техника, при которой программа или код не создаёт дополнительных стековых кадров для рекурсии, когда вызов функции является хвостовым.

Например, ниже приведён классический (или «головной») рекурсивный вариант функции факториала, который использует стек для каждого шага. Каждый шаг должен быть обработан до `n * factorial(n - 1)`:

```javascript
function factorial(n) {
  if (n === 0) {
    return 1;
  }
  return n * factorial(n - 1);
}
console.log(factorial(5)); //120
```

Но если использовать функции хвостовой рекурсии, они передают все необходимые данные вниз по рекурсии, не полагаясь на стек:

```javascript
function
``` проверка типа обработчика .then()
```javascript
function isPromise(value) {
  return Boolean(value && typeof value.then === "function");
}
var i = 1;
var promise = new Promise(function (resolve, reject) {
  resolve();
});

console.log(isPromise(i)); // false
console.log(isPromise(promise)); // true
```

Как определить, вызвана ли функция как конструктор
- id: sudheerj-js-417
- tags: javascript, how-to-detect-if-a-function-is-called-as
- level: middle
Вы можете использовать псевдосвойство new.target, чтобы определить, была ли функция вызвана как конструктор (с оператором new) или как обычный вызов функции.  
1. Если конструктор или функция вызываются с помощью оператора new, new.target возвращает ссылку на конструктор или функцию.  
2. При обычных вызовах функции new.target равен undefined.
```javascript
function Myfunc() {
  if (new.target) {
    console.log("вызвано с new");
  } else {
    console.log("не вызвано с new");
  }
}

new Myfunc(); // вызвано с new
Myfunc(); // не вызвано с new
``` массивы / объекты / строки) разворачиваются в отдельные аргументы/элементы. То есть параметр rest противоположен оператору spread.

Какие существуют разные типы генераторов
- id: sudheerj-js-420
- tags: javascript, what-are-the-different-kinds-of-generato
- level: junior
Существует пять видов генераторов,
1. Объявление генераторной функции:
  ```javascript
function* myGenFunc() {
  yield 1;
  yield 2;
  yield 3;
}
const genObj = myGenFunc();
```
2. Выражения генераторных функций:
  ```javascript
const myGenFunc = function* () {
  yield 1;
  yield 2;
  yield 3;
};
const genObj = myGenFunc();
```
3. Определения методов‑генераторов в объектных литералах:
  ```javascript
const myObj = {
  *myGeneratorMethod() {
    yield 1;
    yield 2;
    yield 3;
  },
};
const genObj = myObj.myGeneratorMethod();
```
4. Определения методов‑генераторов в классе:
  ```javascript
class MyClass {
  *myGeneratorMethod() {
    yield 1;
    yield 2;
    yield 3;
  }
}
const Это относится к тому, что они перебирают:
1. for..in перебирает все перечислимые ключи свойств объекта
2. for..of перебирает значения итерируемого объекта.
Давайте объясним эту разницу на примере,
```javascript
let arr = ["a", "b", "c"];

arr.newProp = "newVlue";

// ключи являются ключами свойств
for (let key in arr) {
  console.log(key); // 0, 1, 2 & newProp
}

// значения являются значениями свойств
for (let value of arr) {
  console.log(value); // a, b, c
}
```
Поскольку цикл for..in перебирает ключи объекта, первый цикл выводит 0, 1, 2 и newProp, перебирая массив. Цикл for..of перебирает значения структуры данных arr и выводит a, b, c в консоль.

Как определить свойства экземпляра и свойства не экземпляра
- id: sudheerj-js-423
- теги: javascript, how-do-you-define-instance-and-non-insta
- уровень: senior
Свойства экземпляра должны определяться внутри методов класса. Например, свойства name и age определяются. 25
- tags: javascript, how-to-invoke-an-iife-without-any-extra-
- level: junior
Immediately Invoked Function Expressions (IIFE) требуют пару круглых скобок, чтобы обернуть функцию, содержащую набор операторов.
```js
(function (dt) {
  console.log(dt.toLocaleTimeString());
})(new Date());
```
Поскольку как IIFE, так и оператор `void` отбрасывают результат выражения, можно избавиться от лишних скобок, используя оператор `void` для IIFE, как показано ниже:
```js
void (function (dt) {
  console.log(dt.toLocaleTimeString());
})(new Date());
```

Можно ли использовать выражения в case‑операторах `switch`?
- id: sudheerj-js-426
- tags: javascript, is-that-possible-to-use-expressions-in-s
- level: senior
Вы могли видеть, что выражения используют в условии `switch`, но также их можно применять в `case`, задав условию `switch` значение `true`. Рассмотрим пример с погодными условиями в зависимости от температуры:
```js
const weather = (function getWeather(temp) {
  switch ;
```  
It is also possible to add more styles for the content. For example, the font-size can be modified for the above text
```js
console.log(
  "%cThis is a red text with bigger font",
  "color:red; font-size:20px"
);
```

What is nullish coalescing operator (??)?
- id: sudheerj-js-429
- tags: javascript, what-is-nullish-coalescing-operator
- level: junior
It is a logical operator that returns its right-hand side operand when its left-hand side operand is null or undefined, and otherwise returns its left-hand side operand. This can be contrasted with the logical OR (||) operator, which returns the right-hand side operand if the left operand is any falsy value, not only null or undefined.
```js
console.log(null ?? true); // true
console.log(false ?? true); // false
console.log(undefined ?? true); // true
```

How do you group and nest console output?
- id: sudheerj-js-430
- tags: javascript, how-do-you-group-and-nest-console-output
- level: junior
``` Начало от первого (0) до последнего (array.length - 1) называется плотным массивом. Если хотя бы один элемент отсутствует на каком‑либо индексе, массив называется разрежённым.  

Посмотрим на два приведённых ниже типа массивов,
```js
const avengers = ["Ironman", "Hulk", "CaptainAmerica"];
console.log(avengers[0]); // 'Ironman'
console.log(avengers[1]); // 'Hulk'
console.log(avengers[2]); // 'CaptainAmerica'
console.log(avengers.length); // 3

const justiceLeague = ["Superman", "Aquaman", , "Batman"];
console.log(justiceLeague[0]); // 'Superman'
console.log(justiceLeague[1]); // 'Aquaman'
console.log(justiceLeague[2]); // undefined
console.log(justiceLeague[3]); // 'Batman'
console.log(justiceLeague.length); // 4
```

Какими различными способами можно создать разрежённые массивы?  
- id: sudheerj-js-432  
- tags: javascript, what-are-the-different-ways-to-create-sp  
- level: junior  

Существует 4 различных способа создания разрежённых массивов в JavaScript  
1. Литерал массива: пропустить значение при использовании … возврат после задержки в миллисекундах.  
2. Set Immediate: Функция setImmediate используется для выполнения функции сразу после завершения текущего цикла событий.  
3. Process NextTick: Если process.nextTick() вызывается в определённой фазе, все обратные вызовы, переданные в process.nextTick(), будут выполнены до продолжения цикла событий. Это блокирует цикл событий и приводит к деградации ввода‑вывода (I/O Starvation), если process.nextTick() вызывается рекурсивно.  

Как обратить массив, не изменяя оригинальный массив?  
- id: sudheerj-js-434  
- tags: javascript, how-do-you-reverse-an-array-without-modi  
- level: senior  

Метод reverse() меняет порядок элементов в массиве, но мутирует оригинальный массив. Возьмём простой пример, чтобы продемонстрировать этот случай,  
```javascript
const originalArray = [1, 2, 3, 4, 5];
const newArray = originalArray.reverse();

console.log(newArray); // [ 5, 4, 3, 2, 1]
console.log(originalArray); // [ 5, 4, 3, 2, 1]
```  
Существует несколько решений, которые не мутируют оригинальный массив. Array = [1, 2, 3, 4, 5];
const newArray = originalArray.reduce((accumulator, value) => {
  return [value, ...accumulator];
}, []);

console.log(originalArray); // [1, 2, 3, 4, 5]
console.log(newArray); // [ 5, 4, 3, 2, 1]
```
4. Использование методов reduceRight и spread: Здесь выполняется функция‑редуктор справа (т. е. в обратном направлении метода reduce) над элементами массива и к накопленному массиву добавляется слева с помощью синтаксиса spread
  ```javascript
const originalArray = [1, 2, 3, 4, 5];
const newArray = originalArray.reduceRight((accumulator, value) => {
  return [...accumulator, value];
}, []);

console.log(originalArray); // [1, 2, 3, 4, 5]
console.log(newArray); // [ 5, 4, 3, 2, 1]
```
5. Использование методов reduceRight и push: Здесь выполняется функция‑редуктор справа (т. е. в обратном направлении метода reduce) над элементами массива и итерационное значение добавляется в аккумулятор с помощью push
  ```javascript
const originalArray = [1, 2, 3, 4, 5];
const newArray = g.
     <body>
        <custom-element>
   </body>

Что такое глобальный контекст выполнения?
- id: sudheerj-js-436
- tags: javascript, what-is-global-execution-context
- level: junior
Глобальный контекст выполнения — это контекст по умолчанию или первый контекст выполнения, который создаётся движком JavaScript до выполнения любого кода (то есть когда файл впервые загружается в браузере). Весь глобальный код, который не находится внутри функции или объекта, будет исполняться в этом глобальном контексте выполнения. Поскольку движок JS однопоточный, будет только одна глобальная среда и только один глобальный контекст выполнения.
Например, приведённый ниже код, за исключением кода внутри функций или объектов, исполняется в глобальном контексте выполнения.
```javascript
var x = 10;

function A() {
  console.log("Start function A");

  function B() {
    console.log("In function B");
  }

  B();
}

A();

console.log("GlobalContext");
```

Что такое контекст выполнения функции? может привести к проблемам с производительностью. При использовании дебаунса вызов функции откладывается до тех пор, пока пользователь не перестанет вводить текст в течение указанного периода (например, 300 мс). Если пользователь продолжает ввод до истечения этого времени, таймер сбрасывается.

Типичные сценарии использования дебаунса:
* Подсказки в поле поиска (ожидать паузы ввода перед получением результатов)
* Автосохранение текстовых полей (сохранять только после того, как пользователь перестал вводить текст)
* Предотвращение двойных кликов по кнопкам
* Эффективная обработка событий изменения размеров окна или прокрутки

Пример функции дебаунса:
JavaScript
```js
function debounce(func, timeout = 500) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, timeout);
  };
}
```
Пример использования:
JavaScript
```js
function fetchResults() {
  console.log("Fetching input suggestions");
}
const processChange = debounce(fetchResults, 300);

// Привязать к элементу ввода
<input type="text" onkeyup="processChange()" />
``` andler вызывается не чаще, чем заданный интервал. Это помогает улучшить производительность, снижая количество дорогих вызовов функций и предотвращая узкие места в работе.  
Распространённые сценарии использования:  
* События изменения размера окна  
* События прокрутки  
* События перемещения мыши или перетаскивания  
* Ограничение частоты запросов к API  

Как работает throttling? Throttling будет выполнять функцию не более одного раза за указанный интервал времени, игнорируя дополнительные вызовы до истечения интервала.  

Пример: реализация и использование throttling  
JavaScript  
```css
// Простая функция throttle: позволяет 'func' выполняться не чаще, чем раз в 'limit' мс
function throttle(func, limit) {
  let inThrottle = false;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Пример использования: throttling обработчика события прокрутки
function handleScrollAnimation() {
  console.log('Scroll event');
}
``` консоль.log(adventurer.someNonExistentMethod?.());
// ожидаемый вывод: undefined

Что такое запись окружения?
- id: sudheerj-js-441
- теги: javascript, what-is-an-environment-record
- уровень: junior
Согласно спецификации ECMAScript 262 (9.1):
Запись окружения — тип спецификации, используемый для определения ассоциации идентификаторов с конкретными переменными и функциями на основе лексической вложенной структуры кода ECMAScript.
Обычно запись окружения связана с какой‑то конкретной синтаксической конструкцией кода ECMAScript, такой как объявление функции, блочный оператор или оператор catch в конструкции try.
Каждый раз, когда такой код исполняется, создаётся новая запись окружения, фиксирующая привязки идентификаторов, созданные этим кодом.

Как проверить, является ли переменная массивом?
- id: sudheerj-js-442
- теги: javascript, how-to-verify-if-a-variable-is-an-array
- уровень: senior
Можно проверить, является ли переменная экземпляром массива, используя три разных "};
    console.log(numbers.constructor === Array); // true
    console.log(user.constructor === Array); // false
    ```

Что такое передача по значению и передача по ссылке?
- id: sudheerj-js-443
- tags: javascript, what-is-pass-by-value-and-pass-by-refere
- level: junior
Передача по значению создаёт новое место в памяти и делает копию значения. Примитивы, такие как строка, число, логический тип и т.д., действительно создают новую копию. Поэтому изменение одного значения не влияет на другое значение, т.е. значения независимы друг от друга.
```javascript
 let a = 5;
 let b = a;

 b++;
 console.log(a, b); //5, 6
```
В приведённом выше фрагменте кода значение *a* присваивается *b*, и переменная *b* инкрементируется. Поскольку для переменной *b* выделено новое место в памяти, любые изменения этой переменной не влияют на переменную *a*.
Передача по ссылке не создаёт новое место в памяти, а новая переменная использует адрес памяти исходной переменной. Непримитивы, такие как объекты, массивы и теги: javascript, how-do-you-create-your-own-bind-method-u  
- уровень: senior  

Пользовательская функция bind должна быть создана в прототипе Function, чтобы её можно было использовать так же, как другие встроенные функции. Эта пользовательская функция должна возвращать функцию, похожую на оригинальный метод bind, и реализация внутренней функции должна использовать вызов метода apply.  

Функция, которая будет привязываться с помощью пользовательского метода myOwnBind, выступает в роли присоединённой функции (boundTargetFunction), а аргумент служит объектом для вызова метода apply.  

```js
Function.prototype.myOwnBind = function (whoIsCallingMe) {
  if (typeof this !== "function") {
    throw new Error(this + "cannot be bound as it's not callable");
  }
  const boundTargetFunction = this;
  return function () {
    boundTargetFunction.apply(whoIsCallingMe, arguments);
  };
};
```  

Каковы различия между чистыми и нечистыми функциями?  
- id: sudheerj-js-446  
- теги: javascript, what-are-the-differences-between-pure-an  
- уровень: вызов функции или выражения. Эти побочные эффекты делают нашу функцию по умолчанию нечистой. Ниже приведены некоторые побочные эффекты, которые делают функцию нечистой,
- Выполнение HTTP‑запроса. Асинхронные функции, такие как fetch и promise, нечисты.
- Манипуляции с DOM
- Изменение входных данных
- Вывод на экран или в консоль: например, console.log() и alert()
- Получение текущего времени
- Вызовы Math.random(): изменяют внутреннее состояние объекта Math

Что такое функции compose и pipe?
- id: sudheerj-js-449
- tags: javascript, what-are-compose-and-pipe-functions
- level: junior
«compose» и «pipe» — это две техники, обычно используемые в функциональном программировании для упрощения сложных операций и повышения читаемости кода. Они не являются встроенными в JavaScript, а представляют собой функции высшего порядка. compose() применяет любой набор функций справа налево к результату предыдущей функции.

Что такое модульный паттерн?
- id: sudheerj-js-450
- tags: javascript ```javascript
getName: () => getEmployeeName(),
getDepartment: () => getDepartmentName(),
};
})();
```

```javascript
console.log(createEmployee.name);
console.log(createEmployee.department);
console.log(createEmployee.getName());
console.log(createEmployee.getDepartment());
```

Примечание: имитирует концепцию классов с закрытыми переменными и методами.

Что такое композиция функций?
- id: sudheerj-js-451
- теги: javascript, what-is-function-composition
- уровень: junior

Это подход, при котором результат одной функции передаётся следующей функции, которая передаётся следующей и так далее, пока не будет выполнена последняя функция, дающая окончательный результат.

```javascript
// пример
const double = (x) => x * 2;
const square = (x) => x * x;

var output1 = double(2);
var output2 = square(output1);
console.log(output2);

var output_final = square(double(2));
console.log(output_final);
```

Как использовать `await` вне async‑функции до ES2022?
- id: sudheerj-js-452
- теги: ``` Функция вызывается там, где она вызывается, а не там, где определена. Это имеет важное значение при написании объектно‑ориентированного и событийно‑ориентированного кода, так как позволяет методам взаимодействовать с данными объекта, которому они принадлежат.
Пример 1: this в глобальном контексте
console.log(this);
- В глобальном контексте this ссылается на глобальный объект (например, window в браузере).
Пример 2: this в функции
function displayThis() {
  console.log(this);
}

displayThis();
- В обычной функции this ссылается на глобальный объект (window в браузере и global в nodejs) в нестрогом режиме. В строгом режиме его значение undefined.
Пример 3: this в методе
const person = {
  name: "John",
  greet: function () {
    console.log("Hello, " + this.name);
  },
};

person.greet();
- В методе this ссылается на объект, которому принадлежит метод (person в данном случае).
Пример 4: this в обработчике события
 document.getElementById("myButton").addEventListener("click", function () {
          console.log(this);
 });
- В Сохраняют доступ к переменным из их содержащей (внешней) области видимости даже после того, как внешняя функция завершила выполнение. Это значит, что функция, определённая внутри другой функции, может обращаться к переменным внешней функции, даже если внешняя функция уже вернула управление. Ниже перечислены некоторые распространённые варианты использования замыканий:
- Конфиденциальность данных: замыкания можно использовать для создания приватных переменных и методов. Определяя переменные внутри области видимости функции и возвращая вложенные функции, имеющие доступ к этим переменным, можно реализовать форму инкапсуляции, ограничивая доступ к определённым данным или функционалу.
- Фабрики функций: замыкания часто применяют для создания функций с заранее заданными параметрами. Это удобно, когда необходимо создать несколько функций с похожим поведением, но разными конфигурациями.
- Функции‑обратные вызовы: замыкания часто используются в асинхронном программировании, например при обработке слушателей событий или AJAX‑запросов. Внутренняя функция захватывает переменные из внешней области видимости и , движок JavaScript создаёт контекст выполнения и настраивает окружение скрипта. Это включает создание объектa переменных и цепочки областей видимости.  
- Фаза выполнения: на этой фазе движок JavaScript исполняет код в контексте выполнения. Это включает оценку выражений, присвоение значений переменным и вызов функций.  
Контекст выполнения создаётся, когда вызывается функция. Код функции затем исполняется в этом контексте выполнения. Когда функция возвращает значение, контекст выполнения уничтожается.  

Какие возможные причины утечек памяти?  
- id: sudheerj-js-456  
- tags: javascript, what-are-the-possible-reasons-for-memory  
- level: junior  
Утечки памяти могут приводить к плохой производительности, длительному времени загрузки и даже к сбоям в веб‑приложениях. Ниже перечислены некоторые распространённые причины утечек памяти,  
1. Чрезмерное использование глобальных переменных или отсутствие ключевого слова var в локальной области.  
2. Забвение очистки таймеров, установленных с помощью setTimeout или Функции существуют для массивов, строк, DOM и методов промисов в JavaScript. Эти функции высшего порядка обеспечивают значительный уровень абстракции. Список функций в этих категориях приведён ниже,
1. массивы: map, filter, reduce, sort, forEach, some и т.д.
2. DOM: метод DOM element.addEventListener(type, handler) также принимает функцию‑обработчик в качестве второго аргумента.
3. строки: метод replace().

Какие преимущества дают функции высшего порядка?
- id: sudheerj-js-459
- tags: javascript, what-are-the-benefits-higher-order-funct
- level: junior
Основные преимущества функций высшего порядка:
1. Абстракция
2. Переиспользуемость
3. Неизменяемость
4. Модульность

Как создать полифиллы для методов map, filter и reduce?
- id: sudheerj-js-460
- tags: javascript, how-do-you-create-polyfills-for-map-filt
- level: senior
Полифиллы для методов массивов, таких как map, filter и reduce, можно создать, расширяя прототип Array.
1. map:
Встроенный метод Array.map... может принимать три аргумента.
i. Текущее значение ii. Индекс текущего значения (необязательно) iii. массив (необязательно)
Синтаксис выглядит так,
```js
let newArray = arr.filter(callback(currentValue[, index, arr) {
  // вернуть новый массив, элементы которого удовлетворяют условиям callback
})
```
Создадим наш полифил filter, основываясь на приведённом синтаксисе,
```js
Array.prototype.myFilter = function (cb) {
  let newArr = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) {
      newArr.push(this[i]);
    }
  }
  return newArr;
};

const nums = [1, 2, 3, 4, 5, 6];
const evenNums = nums.myFilter((x) => x % 2);
console.log(evenNums); // [2, 4, 6]
```
3. reduce:
Синтаксис встроенного метода Array.reduce будет полезен для написания собственного полифила. Метод reduce принимает функцию‑обратного вызова в качестве первого аргумента и начальное значение во втором аргументе.
Функция‑обратный вызов может принимать четыре аргумента. i. Аккумулятор ii. Текущее значение iii. Значения: Метод `map` возвращает новый массив с преобразованными элементами, тогда как метод `forEach` возвращает `undefined`, хотя оба выполняют одну и ту же задачу.  
```js
const arr = [1, 2, 3, 4, 5];
arr.map(x => x * x); // [1, 4, 9, 16, 25]
arr.forEach(x => x * x); //
```  

Метод `forEach()` в JavaScript всегда возвращает `undefined`. Это происходит потому, что `forEach()` используется для перебора массивов и выполнения побочных эффектов над каждым элементом, а не для возврата `нового массива` или преобразования исходного массива.  

2. Методы цепочки: Метод `map` поддерживает чейнинг, т.е. его можно сочетать с `reduce`, `filter`, `sort` и другими методами. В то время как `forEach` нельзя связать с другими методами, потому что он возвращает значение `undefined`.  
```js
const arr = [1, 2, 3, 4, 5];
arr.map((x) => x * x).reduce((total, cur) => total + cur); // 55
arr.forEach((x) => x * x).reduce((total, cur) => total + cur);
// Uncaught TypeError: Cannot read properties of undefined (reading 'reduce')
```  

3. Мутирование: Метод `map` не мутирует исходный массив. спускается постепенно с вершины дерева DOM к целевому элементу, когда щёлкается вложенный элемент. Прежде чем событие click достигнет конечного элемента, событие click каждого родительского элемента должно быть вызвано.  
2. Фаза цели: это фаза, в которой событие, изначально произошедшее, достигает целевого элемента.  
3. Фаза всплытия: это обратная фаза захвата. В этой фазе событие всплывает от целевого элемента через его родительский элемент, предка и достигает глобального объекта window.  
Пиктографическое представление этих трёх фаз событий в DOM выглядит следующим образом,  

Какие реальные сценарии использования proxy?  
- id: sudheerj-js-464  
- tags: javascript, what-are-the-real-world-use-cases-of-pro  
- level: senior  
Прокси не используются в обычной повседневной работе с JavaScript, но они позволяют реализовать множество интересных паттернов программирования. Некоторые реальные сценарии использования перечислены ниже:  
1. Vue 3 использует концепцию proxy для реализации реактивного состояния  
2. SolidJS непрерывный буферный метод, используемый в нединамических языках. Движок V8 предоставил решение под названием скрытые классы для оптимизации времени доступа при получении свойства объекта. Эта оптимизация достигается за счёт совместного использования скрытых классов среди объектов, созданных аналогичным способом. Эти скрытые классы привязаны к каждому объекту, чтобы отслеживать его форму.  
Когда движок V8 видит объявление функции‑конструктора (например, Person), он создаёт скрытый класс (назовём его Class01) без каких‑либо смещений. Как только выполняется первое присваивание свойства (this.name = name), V8 создаёт новый скрытый класс (назовём его Class02), наследующий все свойства предыдущего скрытого класса (Class01), и присваивает свойству смещение 0. Этот процесс позволяет компилятору пропускать поиск в словаре при попытке получить то же самое свойство (например, name). Вместо этого V8 напрямую указывает на Class02. Та же процедура происходит, когда вы добавляете новые свойства к объекту.  
Например, добавление свойства age и поиск типа в кэше.
Рассмотрим пример, когда компилятор сохраняет тип объекта shape в кэше для повторных вызовов в цикле.
```js
let shape = { width: 30, height: 20 }; // Компилятор сохраняет тип в кэше как { width: <int>, height: <int> } после повторных вызовов
```

```js
function area(obj) {
  // Вычисление площади
}
for (let i = 0; i < 100; i++) {
  area(shape);
}
```
После нескольких успешных вызовов одного и того же метода `area` с объектом того же скрытого класса движок V8 пропускает поиск скрытого класса и просто добавляет смещение свойства к указателю объекта. В результате повышается скорость выполнения.
Существует основные три типа inline‑caching:
1. **Monomorphic** – оптимизированный метод кэширования, при котором всегда передаётся один и тот же тип объектов.
2. **Polymorphic** – слегка оптимизированный метод кэширования, при котором может быть передано ограниченное количество разных типов объектов.
3. **Megamorphic** – неоптимизированный кэш, позволяющий передавать произвольное количество разных объектов. f страницу, пока выполнение скрипта не завершится.  
Примечание: Вы должны использовать только один из атрибутов async или defer, если присутствует атрибут src.

Что такое лексическая область видимости?  
- id: sudheerj-js-468  
- tags: javascript, what-is-lexical-scope  
- уровень: junior  

Лексическая область видимости — это возможность области функции обращаться к переменным из родительской области.  
```js
<script>
    function x(){
        var a = 10;
        function y(){
            console.log(a); // выведет a, потому что лексическая область видимости сначала ищет 'a' в
            // его локальном пространстве памяти, а затем в пространстве памяти родительской функции
        }
        y();
    }
    x();
</script>
```

Как обнаружить системный тёмный режим в JavaScript?  
- id: sudheerj-js-469  
- tags: javascript, how-to-detect-system-dark-mode-in-javasc  
- уровень: senior  

Комбинация утилитного метода Window.matchMedia() и медиазапроса используется для проверки, выбрал ли пользователь тёмную цветовую схему в своей Создавайте плавные, эффективные анимации. Он в основном используется для анимаций и визуальных обновлений, делая его незаменимым инструментом для повышения производительности при анимации элементов в вебе.
const element = document.getElementById("myElement");
function animate() {
  let currentPosition = parseInt(window.getComputedStyle(element).left, 10);

  // Move the element 2px per frame
  currentPosition += 2;
  element.style.left = currentPosition + "px";
  // If the element hasn't moved off-screen, request the next frame
  if (currentPosition < window.innerWidth) {
    requestAnimationFrame(animate);
  }
}
// Start the animation
requestAnimationFrame(animate);

В чём разница между методами substring и substr?
- id: sudheerj-js-471
- tags: javascript, what-is-the-difference-between-substring
- уровень: начинающий
Оба метода substring и substr используются для извлечения части строки, но между методами substring() и substr() существуют тонкие различия в синтаксисе. t, чтобы по возможности избегать его использования.

Как найти количество параметров, которое ожидает функция?
- id: sudheerj-js-472
- tags: javascript, how-to-find-the-number-of-parameters-exp
- level: senior
Объект функции имеет свойство length, которое указывает, сколько формальных параметров ожидает функция. Это статическое значение, задаваемое функцией, а не количество аргументов, с которыми функция вызывается (arguments.length). Основное использование свойства length:

```javascript
function multiply(x, y) {
  return x * y;
}

function sum(a, b, c) {
  return a + b + c;
}

console.log(multiply.length); //2
console.log(sum.length); //3
```

Но есть несколько важных правил, которые необходимо учитывать при использовании свойства length.

1. Значения по умолчанию: учитываются только параметры, расположенные перед параметром со значением по умолчанию.  
```javascript
function sum(a, b = 2, c = 3) {
  return a + b + c;
}
console.log(sum.length); // 1
```

2. Параметры rest: параметры rest исключаются из свойства length.  
```javascript
function sum(a,
``` globalThis предоставляет стандартный способ доступа к глобальному объекту без написания различных фрагментов кода для поддержки нескольких сред. Например, глобальный объект, возвращаемый в разных средах, выглядит следующим образом,
//1. браузерная среда
console.log(globalThis); // => Window {...}

//2. среда node.js
console.log(globalThis); // => Object [global] {...}

//3. среда web worker
console.log(globalThis); // => DedicatedWorkerGlobalScope {...}

Какие методы мутируют массив?
- id: sudheerj-js-474
- tags: javascript, what-are-the-array-mutation-methods
- level: junior
Методы массивов JavaScript можно разделить на две группы:
1. Мутирующие методы: Это методы, которые непосредственно изменяют исходный массив.
2. Немутационные методы: Эти методы возвращают новый массив, не изменяя оригинальный.
Всего существует 9 методов, которые мутируют массивы,
1. push: Добавляет один или несколько элементов в конец массива и возвращает новую длину.
2. pop: Удаляет Переменные, объявленные в модуле, по умолчанию являются приватными и могут быть доступны другим модулям только в случае их явного экспорта.  
Ключевые характеристики области видимости модуля:  
1. Переменные, объявленные в модуле, видимы только в рамках этого модуля.  
2. Каждый модуль имеет собственную область видимости верхнего уровня.  
3. Переменные и функции должны быть явно экспортированы, чтобы их можно было использовать в других модулях.  
4. Глобальная область видимости не может получить доступ к переменным модуля, если они не экспортированы и не импортированы явно.  
5. Модули всегда выполняются в строгом режиме.  

```js
// moduleA.js

// Эта переменная ПРИВАТНА для moduleA. Это как инструмент внутри закрытого ящика.
const privateVariable = "I am private";

// Эта переменная ПУБЛИЧНА, потому что экспортирована. Другие могут использовать её при импорте moduleA.
export const publicVariable = "I am public";

// ПУБЛИЧНАЯ функция, потому что экспортирована. Но она всё равно может обращаться к privateVariable внутри moduleA.
export function publicFunction() {
  console.log(privateVariable); // ✅ Это работает, потому что мы внутри
}
``` Переменные внутри вложенных областей видимости.  
Теневание (shadowing) происходит, когда переменная, объявленная в определённой области (например, в функции или блоке), имеет то же имя, что и переменная, объявленная во внешней области. Внутренняя переменная затем «затмевает» внешнюю, то есть внутри своей области она имеет приоритет.  

Возьмём пример, где внутренний `a` в функции `func()` затмевает внешний переменный `a`.  

```javascript
let a = 10;

function func() {
  let a = 20; // Затмевает внешний 'a'
  console.log(a); // 20
}

func();
console.log(a); // 10
```  

Незаконное теневание в JavaScript относится к синтаксической ошибке, которая возникает, когда пытаются объявить переменную с блочной областью видимости (`let` или `const`) с тем же именем, что и переменная, объявленная с помощью `var`, в той же или пересекающейся области.  

Например, объявление одновременно блочно‑объявленной переменной и переменной функции с одинаковым именем внутри функции приводит к незаконному теневанию.  

```javascript
function test() {
  var a = 10;
  let a = 20; // 
}
``` Это может произойти, если:
1. Элемент DOM удалён, но слушатель всё ещё ссылается на него.
2. Обратный вызов (обработчик события) удерживает ссылку на большой объект или замыкание, которое нельзя очистить.
3. Глобальные объекты, такие как window, document и т.д., сохраняют слушатели бесконечно, если их не удалить вручную.
Поэтому, если вы добавляете какие‑либо обработчики событий к элементу DOM, рекомендуется удалять их после использования, как показано ниже,
   const button = document.getElementById("btn");

    function handleClick() {
      console.log("Clicked!");
    }

    button.addEventListener("click", handleClick);

    // Всегда удаляйте после завершения
    button.removeEventListener("click", handleClick);

Что такое structuredClone и как он используется для глубокого копирования объектов?
- id: sudheerj-js-478
- tags: javascript, what-is-structuredclone-and-how-is-it-us
- level: senior
В JavaScript, structuredClone() — встроенный метод, используемый для создания глубокой копии значения. Он безопасно клонирует вложенные объекты, массивы, Map, Set, Date, ngs), тогда как Object.freeze() применяется к значениям (объектам).
1. **`const`**: Предотвращает переназначение идентификатора переменной. Гарантирует, что имя переменной всегда указывает на одну и ту же ссылку в памяти. Однако, если переменная содержит объект или массив, *содержимое* этого объекта всё ещё может быть изменено.
2. **`Object.freeze()`**: Предотвращает изменение свойств объекта. Делает объект неизменяемым (нельзя добавить, удалить или изменить свойства), но не влияет на само присваивание переменной (если только переменная не объявлена с `const`).

**Пример:**

```javascript
  // Случай 1: Используем const (переназначение запрещено, мутация разрешена)
  const person = { name: "John" };
  person.name = "Doe"; // ✅ Разрешено: объект изменяемый
  console.log(person.name); // "Doe"

  // person = { name: "Jane" }; // ❌ Ошибка: присваивание константе

  // Случай 2: Используем Object.freeze (переназначение разрешено, мутация запрещена)
  let profile = {
``` причины)

**Когда использовать Promise.any():**

- **Самый быстрый ресурс**: При получении данных с нескольких зеркал/CDN и необходимости первого успешного ответа
- **Избыточные сервисы**: При вызове нескольких избыточных API и необходимости, чтобы хотя бы один из них завершился успешно
- **Механизмы отката**: Когда у вас есть основной и резервный источники данных

**Пример:**

```javascript
// Получение данных с нескольких CDN — используем тот, который ответит первым
const cdn1 = fetch('https://cdn1.example.com/data.json');
const cdn2 = fetch('https://cdn2.example.com/data.json');
const cdn3 = fetch('https://cdn3.example.com/data.json');

Promise.any([cdn1, cdn2, cdn3])
  .then(response => response.json())
  .then(data => console.log('First successful response:', data))
  .catch(error => {
    // Только если ВСЕ промисы отклонятся
    console.error('All CDNs failed:', error.errors);
  });

// Сравнение с другими методами Promise:
const promises = [
  Promise.reject('Error 1'),
  Promise.resolve('Success!'),
``` (введено в ES2020) предоставляет способ представлять целые числа, превышающие 2^53 − 1 (самое большое число, которое JavaScript может надёжно представить с примитивом Number).

Ключевые различия:
Особенность Number BigInt
Максимальное безопасное целое число 2^53 − 1 (9 007 199 254 740 991) Нет теоретического ограничения
Синтаксис 42 42n или BigInt(42)
Тип "number" "bigint"
Десятичные дроби Поддерживает десятичные дроби Только целые
Математические операции Работает с объектом Math Нельзя использовать объект Math
JSON Поддержка JSON из коробки Отсутствует поддержка JSON из коробки
Смешивание операций N/A Нельзя смешивать с Number без явного преобразования

Создание BigInt:
```javascript
 // Использование суффикса 'n'
 const bigInt1 = 9007199254740991n;
 const bigInt2 = 123456789012345678901234567890n;

 // Использование функции BigInt()
 const bigInt3 = BigInt("9007199254740991");
 const bigInt4 = BigInt(9007199254740991);

 console.log(typeof bigInt1); // "bigint"
```

Типичные сценарии использования:
```javascript
 // 1. Арифметика больших целых чисел
 const largeNumber = 9007199254740992n;
 const
``` ```javascript
// Отсутствует поддержка десятичных чисел
const decimal = 3.5n; // SyntaxError

// Нельзя использовать с объектом Math
Math.sqrt(16n); // TypeError

// Сериализация JSON требует пользовательской обработки
const data = { id: 123n };
JSON.stringify(data); // TypeError: Не знаю, как сериализовать BigInt

// Решение для JSON:
JSON.stringify(data, (key, value) => 
  typeof value === 'bigint' ? value.toString() : value
);
```

Что такое приватные поля класса в JavaScript?
- id: sudheerj-js-482
- tags: javascript, what-are-private-class-fields-in-javascr
- level: senior
Приватные поля класса (введённые в ES2022) — это свойства класса, которые доступны только внутри самого класса. Они предваряются символом решётки (#) и обеспечивают реальное инкапсулирование в классах JavaScript.

Ключевые особенности:
1. Настоящая приватность: недоступно извне класса, даже с использованием квадратных скобок
2. Приватность экземпляра: каждый объект имеет свои собственные приватные поля
3. Изоляция в подклассах: приватные поля не … ```javascript
class BankAccount {
  #balance;
  #pin;
  #accountHolder;

  constructor(name, accountNumber, initialBalance, pin) {
    this.#accountHolder = name;
    this.accountNumber = accountNumber;
    this.#balance = initialBalance;
    this.#pin = pin;
  }

  #validatePin(inputPin) {
    return inputPin === this.#pin;
  }

  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount, pin) {
    if (!this.#validatePin(pin)) {
      throw new Error('Неверный PIN');
    }
    if (this.#balance >= amount) {
      this.#balance -= amount;
      return amount;
    }
    throw new Error('Недостаточно средств');
  }

  getBalance(pin) {
    if (!this.#validatePin(pin)) {
      throw new Error('Неверный PIN');
    }
    return this.#balance;
  }

  // Статические приватные поля
  static #bankName = 'SecureBank';
  
  static getBankName() {
    return this.#bankName;
  }
}

// Использование
const account = new BankAccount('Alice', '123456', 1000, '1234');

account.deposit(500);
console.log(account.getBalance('1234')); // 1500

// Попытка доступа к приватным полям вызывает ошибку
console.log(account.#balance); // SyntaxError: Private field '#balance' must be declared in an enclosing class
console.log(account['#balance']); // undefined (нотация скобок не работает)

// Даже рефлексия не работает
console.log(Object.keys(account)); // ['accountHolder']
console.log(Reflect.ownKeys(account)); // Does not include private fields in public
``` ```javascript
tends Parent {
   #privateField = 'child private'; // Другое поле, не переопределяет

   getChildPrivate() {
     return this.#privateField;
   }
 }

 const child = new Child();
 console.log(child.getPrivate()); // 'parent private'
 console.log(child.getChildPrivate()); // 'child private'
```

Что такое метод `Array.prototype.at()` и зачем он нужен?
- id: sudheerj-js-483
- теги: javascript, what-is-the-array-prototype-at-method-an
- уровень: junior

Метод `at()` (добавлен в ES2022) позволяет получать элементы массива, используя как положительные, так и отрицательные индексы. Он предоставляет более простой и интуитивный способ доступа к элементам с конца массива.

Синтаксис:
```javascript
array.at(index)
```

Ключевые особенности:
1. **Отрицательная индексация**: Отрицательные индексы считаются от конца массива.
2. **Более чистый синтаксис**: Читаемее, чем традиционные способы доступа к последним элементам.
3. **Работает со строками**: Доступно также на `String.prototype`.
4. **Возвращает `undefined`**: Если индекс выходит за границы массива. ```javascript
arr.at(-2));           // 40 ✅ Чистый
console.log(arr[arr.length - 2]);  // 40 ❌ Многословный

// Динамический индекс с конца
const n = 3;
console.log(arr.at(-n));           // 30 ✅ Чистый
console.log(arr[arr.length - n]);  // 30 ❌ Многословный
```
Работает со строками:
```javascript
const text = 'Привет, мир!';

console.log(text.at(0));   // 'H'
console.log(text.at(-1));  // '!'
console.log(text.at(-6));  // 'W'
```
Реальные сценарии использования:
```javascript
// 1. Обработка последних нескольких элементов
const scores = [85, 92, 78, 95, 88];
const lastScore = scores.at(-1);
const secondLastScore = scores.at(-2);
console.log(`Последние два результата: ${secondLastScore}, ${lastScore}`);

// 2. Окружная/циклическая логика
function getElement(array, index) {
  // Положительный: использовать напрямую
  // Отрицательный: считать с конца
  return array.at(index);
}

// 3. Работа с динамическими данными
const messages = ['msg1', 'msg2', 'msg3', 'msg4'];
const latest = messages.at(-1); // Всегда
``` dules?
- id: sudheerj-js-484
- tags: javascript, what-is-top-level-await-in-javascript-mo
- level: senior
Top-level await — это возможность (введённая в ES2022), позволяющая использовать ключевое слово await на верхнем уровне ES‑модулей, вне async‑функций. Это позволяет модулям самостоятельно вести себя как асинхронные функции.
Ключевые характеристики:
1. Только в модулях: работает только в ES‑модулях (не в скриптах или CommonJS)
2. Блокирует выполнение: выполнение графа модулей приостанавливается, пока промис не будет разрешён
3. Без async‑обёртки: нет необходимости оборачивать await в async‑функцию
4. Зависимость импорта: модули, импортирующие модуль с top-level await, будут ждать его завершения
До появления top-level await:
```javascript
 // ❌ Старый способ: требуется обёртка функции
 // config.js
 let config;

 async function loadConfig() {
   const response = await fetch('/api/config');
   config = await response.json();
 }

 loadConfig(); // Возвращает промис, но мы не можем использовать await здесь

 export { config }; // config может
``` ```javascript
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.DB_URL);
await client.connect();
export const db = client.db('myapp');
console.log('База данных подключена!');

// 4. Установление зависимостей
// auth.js
const permissions = await fetch('/api/permissions').then(r => r.json());
export const hasPermission = (user, action) => {
  return permissions[user]?.includes(action) || false;
};

// 5. Обнаружение возможностей
// capabilities.js
let wasmSupported = false;
try {
  await WebAssembly.instantiate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]));
  wasmSupported = true;
} catch {}

export { wasmSupported };
```

Module Import Blocking:
```javascript
// slow-module.js
console.log('Запуск медленного модуля');
await new Promise(resolve => setTimeout(resolve, 3000));
console.log('Медленный модуль готов');
export const data = 'Загружено!';

// main.js
console.log('Перед импортом');
import { data } from './slow-module.js';
``` t response.json();
 } catch (error) {
   console.error('Failed to load data:', error);
   data = { default: true }; // Данные по умолчанию
 }

 export { data };
 ```
Важные соображения:
1. Производительность: await на верхнем уровне блокирует весь граф модулей, поэтому используйте его умеренно
2. Влияние ошибок: если await на верхнем уровне отклоняется и не перехвачен, это может помешать загрузке модуля
3. Не для скриптов: работает только в ES‑модулях (файлы с type="module" или расширением .mjs)
4. Круговые зависимости: будьте осторожны с круговыми импортами при использовании await на верхнем уровне
  // ❌ Не делайте так — блокирует всё
await new Promise(r => setTimeout(r, 10000)); // задержка 10 секунд!

// ✅ Лучший подход для инициализации
const dataPromise = fetch('/api/data').then(r => r.json());
export const getData = () => dataPromise; // Позволяет потребителям решать, когда ждать

Что используют WeakRef и FinalizationRegistry?
- id: sudheerj-js-485
- tags: javascript, what-are-weakref-and-finalizationregistr
- level: Практическое использование: кеширование без утечек памяти
```js
class ImageCache {
  #cache = new Map();

  getImage(url) {
    const weakRef = this.#cache.get(url);
    if (weakRef) {
      const image = weakRef.deref();
      if (image) {
        console.log('Кеш найден!');
        return image;
      }
    }

    // Загрузка изображения, если его нет в кеше или оно было собранó
    console.log('Кеш не найден, загрузка...');
    const newImage = this.loadImage(url);
    this.#cache.set(url, new WeakRef(newImage));
    return newImage;
  }

  loadImage(url) {
    // Симуляция загрузки
    return { url, data: `Данные изображения для ${url}` };
  }
}

const cache = new ImageCache();
const img1 = cache.getImage('photo.jpg'); // Кеш не найден
const img2 = cache.getImage('photo.jpg'); // Кеш найден
```

FinalizationRegistry:
FinalizationRegistry позволяет регистрировать обратные вызовы, которые выполняются после того, как объекты собраны сборщиком мусора. Это даёт возможность выполнять действия по очистке, когда объекты более не нужны. handle = this.#actuallyOpenFile(filepath);
     const file = { filepath, handle };
     
     this.#openFiles.set(filepath, handle);
     this.#registry.register(file, filepath);
     
     return file;
   }

   #actuallyOpenFile(filepath) {
     console.log(`Открытие ${filepath}`);
     return { /* файловый дескриптор */ };
   }

   #closeFile(filepath) {
     const handle = this.#openFiles.get(filepath);
     if (handle) {
       console.log(`Автоматическое закрытие ${filepath}`);
       // Закрыть файловый дескриптор
       this.#openFiles.delete(filepath);
     }
   }
 }

 // Пул соединений с базой данных
 class ConnectionPool {
   #registry = new FinalizationRegistry((connectionId) => {
     console.log(`Соединение ${connectionId} освобождено`);
     this.#releaseConnection(connectionId);
   });

   #connections = new Map();

   getConnection() {
     const connectionId = Math.random().toString(36);
     const connection = { id: connectionId, query: () => {} }; WeakRef(value);
     this.#cache.set(key, weakRef);
     this.#registry.register(value, key, weakRef);
   }

   get(key) {
     const weakRef = this.#cache.get(key);
     if (!weakRef) return undefined;

     const value = weakRef.deref();
     if (value === undefined) {
       // Объект был собран, очистить карту
       this.#cache.delete(key);
     }
     return value;
   }

   has(key) {
     return this.get(key) !== undefined;
   }

   delete(key) {
     const weakRef = this.#cache.get(key);
     if (weakRef) {
       this.#registry.unregister(weakRef);
       this.#cache.delete(key);
     }
   }
 }

 const cache = new SmartCache();
 let data = { huge: 'dataset' };
 cache.set('myData', data);
 
 console.log(cache.get('myData')); // { huge: 'dataset' }
 
 data = null; // Удалить сильную ссылку
 // После сборки мусора запись в кэше будет автоматически удалена
 ```
Важные оговорки:
1. Не детерминированный: время работы сборщика мусора непредсказуемо
2. Нет || присваивание
3. ??= — присваивание нулевого слияния
Логическое И присваивание (&&=):
Присваивает значение справа только если значение слева истинно.
```javascript
// Синтаксис: x &&= y
// Эквивалент: x && (x = y)
// или: if (x) { x = y; }

let user = { name: 'Alice', admin: true };

// Традиционный подход
if (user.admin) {
  user.admin = 'super';
}

// С &&=
user.admin &&= 'super';
console.log(user.admin); // 'super'

let guest = { name: 'Bob', admin: false };
guest.admin &&= 'super';
console.log(guest.admin); // false (не изменилось, потому что ложное значение)

// Практический пример: условное преобразование
const data = {
  username: 'john_doe',
  email: 'JOHN@EXAMPLE.COM'
};

// Нормализовать email только если он существует
data.email &&= data.email.toLowerCase();
console.log(data.email); // 'john@example.com'

// Случай использования: применение преобразований
const product = { name: 'Widget', price: 29.99 };
product.price &&= product.price * 1.1;
``` Инициализация
 class Calculator {
   #cache;

   compute(x) {
     this.#cache ||= new Map(); // Инициализировать только один раз
     
     if (!this.#cache.has(x)) {
       this.#cache.set(x, x * x);
     }
     return this.#cache.get(x);
   }
 }
 ```
Оператор объединения с nullish (??=):
Присваивает значение справа только если значение слева равно null или undefined (nullish).
 ```javascript
 // Синтаксис: x ??= y
 // Эквивалентно: x ?? (x = y)
 // или: if (x === null || x === undefined) { x = y; }

 let settings = { volume: 0, brightness: null };

 // Традиционный подход
 if (settings.brightness === null || settings.brightness === undefined) {
   settings.brightness = 50;
 }

 // С ??=
 settings.volume ??= 50;      // Не изменилось (0 не является nullish)
 settings.brightness ??= 50;  // Изменилось (null является nullish)

 console.log(settings); // { volume: 0, brightness: 50 }

 // Главное отличие от ||= 
 let data = {
   count: 0,
   active: false,
   name: ''
 };

 // С ```
// кэш остаётся false (не nullish)
```
Таблица сравнения:
```javascript
let obj = { a: 0, b: false, c: '', d: null, e: undefined };

// &&= (присваивает, если истинно)
obj.a &&= 100; // Не изменилось (0 — ложное)
obj.b &&= 100; // Не изменилось (false — ложное)
obj.c &&= 100; // Не изменилось ('' — ложное)

// ||= (присваивает, если ложное)
obj.a ||= 100; // Меняется на 100
obj.b ||= 100; // Меняется на 100
obj.c ||= 100; // Меняется на 100

// ??= (присваивает, если nullish)
obj.a ??= 100; // Не изменилось (0 не является nullish)
obj.b ??= 100; // Не изменилось (false не является nullish)
obj.c ??= 100; // Не изменилось ('' не является nullish)
obj.d ??= 100; // Меняется на 100 (null — nullish)
obj.e ??= 100; // Меняется на 100 (undefined — nullish)
```
Примеры из реального мира:
```javascript
// 1. Управление состоянием компонента
class Component {
  state = {};

  setState(newState) {
    // Объединить с значениями по умолчанию
    newState.loading ??= false;
    newState.error ??= null;
    newState.data ??= [];
``` Оценивает правую часть при необходимости

Что такое Temporal API и почему его предлагают в качестве замены Date?
- id: sudheerj-js-487
- tags: javascript, what-is-the-temporal-api-and-why-is-it-p
- level: senior
Temporal API — это современное предложение (Stage 3) заменить проблемный объект Date в JavaScript. Оно предоставляет более простой и интуитивный способ работы с датами и временем в JavaScript.

Проблемы с Date:
```javascript
 // 1. Месяцы нумеруются с нуля (январь = 0, декабрь = 11)
 const date1 = new Date(2024, 0, 15); // 15 января 2024 года (сбивает с толку!)
 const date2 = new Date(2024, 12, 15); // На самом деле 15 января 2025 года (переполнение!)
 
 // 2. Изменяемый (может приводить к ошибкам)
 const original = new Date('2024-01-15');
 const modified = original;
 modified.setMonth(5);
 console.log(original); // Также изменён! (неожиданно)
 
 // 3. Путаница с часовыми поясами
 const date3 = new Date('2024-01-15'); // Интерпретируется как UTC
 const date4 = new Date('2024-01-15T00:00:00'); // Интерпретируется как локальное время
``` день (например, ежегодная годовщина)
Основные примеры:
```javascript
// 1. Создание дат (интуитивная нумерация месяцев!)
const date = Temporal.PlainDate.from('2024-01-15');
const date2 = Temporal.PlainDate.from({ year: 2024, month: 1, day: 15 });

console.log(date.toString()); // "2024-01-15"
console.log(date.month); // 1 (Январь — 1, не 0!)

// 2. Неизменяемый (возвращает новый экземпляр)
const original = Temporal.PlainDate.from('2024-01-15');
const modified = original.add({ months: 1 });

console.log(original.toString()); // "2024-01-15" (не изменилось)
console.log(modified.toString()); // "2024-02-15" (новый экземпляр)

// 3. Часовые пояса (явные и понятные)
const zonedDateTime = Temporal.ZonedDateTime.from({
  timeZone: 'America/New_York',
  year: 2024,
  month: 1,
  day: 15,
  hour: 10,
  minute: 30
});

console.log(zonedDateTime.toString());
// "2024-01-15T10:30:00-05:00[America/New_York]"

// Преобразовать в другой часовой пояс
const tokyo =
``` ```javascript
function getAge(birthDate) {
   const today = Temporal.Now.plainDateISO();
   const birth = Temporal.PlainDate.from(birthDate);
   const age = birth.until(today, { largestUnit: 'years' });
   return age.years;
 }

 console.log(getAge('1990-05-15')); // Текущий возраст

 // 2. Расчет рабочих дней
 function addBusinessDays(date, days) {
   let current = Temporal.PlainDate.from(date);
   let remaining = days;

   while (remaining > 0) {
     current = current.add({ days: 1 });
     const dayOfWeek = current.dayOfWeek;
     if (dayOfWeek !== 6 && dayOfWeek !== 7) { // Не выходной
       remaining--;
     }
   }

   return current;
 }

 console.log(addBusinessDays('2024-01-15', 5).toString());

 // 3. Планировщик встреч (с часовыми поясами)
 function scheduleMeeting(localTime, attendeeTimeZones) {
   const meeting = Temporal.ZonedDateTime.from(localTime);
   
   return attendeeTimeZones.map(tz => ({
     timeZone: tz,
     time: meeting.withTimeZone(tz).toString()
   }));
 }
``` ```javascript
g
function formatDuration(start, end) {
  const duration = Temporal.Instant.from(start)
    .until(Temporal.Instant.from(end));

  const hours = Math.floor(duration.total({ unit: 'hours' }));
  const minutes = Math.floor(duration.total({ unit: 'minutes' }) % 60);

  return `${hours}h ${minutes}m`;
}

console.log(formatDuration(
  '2024-01-15T10:00:00Z',
  '2024-01-15T13:45:00Z'
)); // "3h 45m"

// 6. Календарные системы
const gregorian = Temporal.PlainDate.from('2024-01-15');
const islamic = gregorian.withCalendar('islamic');
const hebrew = gregorian.withCalendar('hebrew');

console.log(gregorian.toString()); // "2024-01-15"
console.log(islamic.toString()); // "1445-07-04[u-ca=islamic]"
console.log(hebrew.toString()); // "5784-10-04[u-ca=hebrew]"
```

Сравнение с Date:
```javascript
// Date (старый способ)
const date = new Date();
date.setMonth(date.getMonth() + 1); // Mutates original

// Temporal (новый способ)
const temporal =
``` .Now.plainDateISO();
```
Преимущества Temporal:
1. ✅ Неизменяемый: более безопасное, предсказуемое поведение
2. ✅ Интуитивный API: месяцы начинаются с 1, а не с 0
3. ✅ Учет часовых поясов: поддержка часовых поясов первого класса
4. ✅ Типобезопасный: разные типы для разных случаев использования
5. ✅ Поддержка календарей: работает с негригорианскими календарями
6. ✅ Улучшенная арифметика: интеллектуальные вычисления дат
7. ✅ ISO 8601: нативная поддержка стандартного формата даты
8. ✅ Отсутствие наследия: чистый лист, современный дизайн

В чем разница между for loop и forEach
- id: sudheerj-js-488
- tags: javascript, what-is-the-difference-between-for-loop-
- level: junior
Оба используются для итерации по массивам, но различаются производительностью, гибкостью и назначением.
Цикл for — это основной оператор JavaScript, который дает полный контроль над итерацией:
```javascript
const arr = [1, 2, 3];
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
```
Метод forEach — это метод массива, введённый в ES5, который принимает callback и наследует это автоматически.  
Когда использовать что:  
```javascript
// Use forEach — простые итерации, где важна читаемость
arr.forEach((num) => console.log(num));

// Use for loop — когда нужен break, continue или максимальная производительность
for (let i = 0; i < arr.length; i++) {
  if (arr[i] === target) break; // невозможно с forEach
}
```
Примечание: Цикл for строго более мощный: всё, что делает forEach, может выполнить цикл for, но не наоборот.  

Что такое Symbol и какие у него случаи использования?  
- id: sudheerj-js-489  
- tags: javascript, what-are-symbols-and-what-are-their-use-  
- level: junior  

Symbol — примитивный тип данных, введённый в ES6, который создаёт уникальные и неизменяемые значения. Каждое значение Symbol гарантировано уникально, даже если у него одинаковое описание.  
```javascript
const sym1 = Symbol('description');
const sym2 = Symbol('description');
console.log(sym1 === sym2); // false
```
Распространённые варианты использования:  
1. Создание уникальных ключей свойств: javascript (Object.getPrototypeOf(obj) === proto); // true  
Object.assign() копирует свойства из исходных объектов в целевой объект: javascript  const target = { a: 1 };  const source = { b: 2, c: 3 };  Object.assign(target, source);  console.log(target); // { a: 1, b: 2, c: 3 }  

Ключевые различия:
Object.create()  
Object.assign()  

Создаёт новый объект  
Изменяет существующий объект  

Устанавливает цепочку прототипов  
Копирует собственные свойства  

Для наследования  
Для компоновки/слияния  

Возвращает новый объект  
Возвращает изменённый целевой объект  

```javascript
 // Object.create с свойствами
 const obj1 = Object.create(proto, {
   name: { value: 'John', writable: true }
 });

 // Object.assign с несколькими источниками
 const merged = Object.assign({}, source1, source2, source3);
 ```

Что такое генераторные функции и как они работают?
- id: sudheerj-js-491
- tags: javascript, what-are-generator-functions-and-how-do-
- level: senior
Генераторные функции — это специальные функции, которые могут приостанавливать выполнение и возобновлять его позже, позволяя им итерация больших наборов данных, реализация пользовательских итераторов, управление асинхронными потоками (хотя сейчас предпочтительнее async/await).

Что такое Reflect API и когда его следует использовать?
- id: sudheerj-js-492
- tags: javascript, what-is-the-reflect-api-and-when-should-
- level: senior
Reflect API — это встроенный объект, предоставляющий методы для перехватываемых операций JavaScript. Он отражает многие методы Object, но с некоторыми улучшениями.
```javascript
const obj = { name: 'John', age: 30 };

// Установка свойства
Reflect.set(obj, 'city', 'New York');

// Получение свойства
console.log(Reflect.get(obj, 'name')); // 'John'

// Проверка наличия свойства
console.log(Reflect.has(obj, 'age')); // true

// Удаление свойства
Reflect.deleteProperty(obj, 'age');
```
Преимущества перед методами Object:
1. Возвращает булево значение, указывающее на успех/неуспех:
```javascript
// Object.defineProperty бросает исключение при ошибке
try {
  Object.defineProperty(obj, 'prop', { value: 1 });
} catch (e) {}
``` 0.3); // false
``` 
Решения:
1. Сравнение с эпсилоном: javascript function areEqual(a, b) {   return Math.abs(a - b) < Number.EPSILON; } console.log(areEqual(0.1 + 0.2, 0.3)); // true 
2. Округление до фиксированных десятичных знаков: javascript const result = Math.round((0.1 + 0.2) * 100) / 100; // 0.3 
3. Использование toFixed() или toPrecision(): javascript const sum = (0.1 + 0.2).toFixed(2); // "0.30" const num = parseFloat(sum); // 0.3 
4. Работа с целыми числами (центы вместо долларов): javascript const price1 = 10; // $0.10 as 10 cents const price2 = 20; // $0.20 as 20 cents const total = price1 + price2; // 30 cents const dollars = total / 100; // $0.30 
5. Использование библиотек для точных вычислений: javascript // decimal.js, big.js, or bignumber.js const Decimal = require('decimal.js'); const result = new Decimal(0.1).plus(0.2); // 0.3 
```

Что такое шаблонные литералы с тегами и их практические применения?
- id: sudheerj-js-494
- tags: javascript, what-are-tagged-template-literals-and-th
- level: ```javascript
rings, ...values) { // Ищет перевод для шаблона
  return translate(strings, values);
}
const greeting = i18n`Hello ${userName}!`;
```

3. Формирование SQL‑запроса:
```javascript
function sql(strings, ...values) {
  // Безопасно экранирует значения, чтобы предотвратить SQL‑инъекции
  return {
    text: strings.reduce(
      (query, str, i) => query + str + (i < values.length ? `$${i + 1}` : ''),
      ''
    ),
    values: values
  };
}
const query = sql`SELECT * FROM users WHERE id = ${userId}`;
```

4. Styled-components (CSS‑in‑JS):
```javascript
const Button = styled.button`
  background: ${props => props.primary ? 'blue' : 'white'};
  color: ${props => props.primary ? 'white' : 'blue'};
`;
```

В чём разница между `Object.keys()`, `Object.values()` и `Object.entries()`?
- id: sudheerj-js-495
- tags: javascript, what-is-the-difference-between-object-ke
- level: junior

Эти три метода извлекают разные части собственных перечисляемых свойств объекта:
```javascript
const person = {
  name: 'John',
  age:
``` ries(   Object.entries(person).filter(([key, value]) =>      typeof value === 'string'   ) ); 
Примечание: все три метода возвращают только собственные перечисляемые свойства, а не унаследованные.

Что такое API Intl.NumberFormat и как его использовать?
- id: sudheerj-js-496
- tags: javascript, what-is-the-intl-numberformat-api-and-ho
- level: junior
API Intl.NumberFormat предоставляет возможность форматировать числа с учётом языковых особенностей, позволяя выводить числа в соответствии с локальными conventions.

```javascript
// Базовое использование
const formatter = new Intl.NumberFormat('en-US');
console.log(formatter.format(1234567.89)); // "1,234,567.89"

// Разные локали
console.log(new Intl.NumberFormat('de-DE').format(1234567.89));
// "1.234.567,89"

console.log(new Intl.NumberFormat('hi-IN').format(1234567.89));
// "12,34,567.89"
```

Форматирование валюты:
```javascript
const usdFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
``` ement-method-chaining-in-
- уровень: senior
Цепочка методов — это шаблон, при котором несколько методов вызываются последовательно у одного и того же объекта, возвращая this из каждого метода.
```javascript
class Calculator {
  constructor(value = 0) {
    this.value = value;
  }

  add(num) {
    this.value += num;
    return this; // Включить цепочку
  }

  subtract(num) {
    this.value -= num;
    return this;
  }

  multiply(num) {
    this.value *= num;
    return this;
  }

  divide(num) {
    this.value /= num;
    return this;
  }

  getResult() {
    return this.value;
  }
}

const result = new Calculator(10)
  .add(5)
  .multiply(2)
  .subtract(3)
  .getResult();

console.log(result); // 27
```
Продвинутый шаблон с обработкой ошибок:
```javascript
class QueryBuilder {
  constructor() {
    this.query = '';
    this.params = [];
  }
  select(...fields) {
    this.query = `SELECT ${fields.join(', ')}`;
    return this;
  }
``` are-the-differences-between-map-and
- уровень: junior
Хотя и Map, и Object хранят пары «ключ‑значение», у них есть существенные различия:
Типы ключей:
```javascript
// Object – ключи всегда строки или символы
const obj = {};
obj[1] = 'one';
console.log(Object.keys(obj)); // ['1'] – преобразовано в строку

// Map – ключи могут быть любого типа
const map = new Map();
map.set(1, 'one');
map.set({}, 'object');
map.set(() => {}, 'function');
```
Свойство size:
```javascript
const map = new Map([['a', 1], ['b', 2]]);
console.log(map.size); // 2
const obj = { a: 1, b: 2 };
console.log(Object.keys(obj).length); // Ручной подсчет
```
Итерация:
```javascript
const map = new Map([['a', 1], ['b', 2]]);
// Map напрямую итерируемый
for (const [key, value] of map) {
  console.log(key, value);
}

// Для Object требуется Object.entries()
for (const [key, value] of Object.entries(obj)) {
  console.log(key, value);
}
```
Таблица сравнения:
Характеристика Map Object
Типы ключей Любой Строки или символы использование Symbol.iterator — уровень: senior  
Symbol.iterator — это известный символ, который задает итератор по умолчанию для объекта, делая его итерируемым в циклах for...of и с операторами распространения.  

```javascript
// Встроенные итерируемые объекты используют Symbol.iterator
const arr = [1, 2, 3];
const iterator = arr[Symbol.iterator]();

console.log(iterator.next()); // { value: 1, done: false }
console.log(iterator.next()); // { value: 2, done: false }
console.log(iterator.next()); // { value: 3, done: false }
console.log(iterator.next()); // { value: undefined, done: true }
```

Создание пользовательских итерируемых объектов:  

```javascript
class Range {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;

    return {
      next() {
        if (current <= end) {
          return { value: current++, done: false };
        }
        return { done: true };
      }
    };
  }
}

const range =
``` ion-observer-api-w
- уровень: senior
API Intersection Observer предоставляет возможность асинхронно наблюдать за изменениями пересечения целевого элемента с предшествующим элементом или областью просмотра.
Базовое использование:
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log('Элемент виден');
      entry.target.classList.add('visible');
    } else {
      console.log('Элемент не виден');
    }
  });
});
const target = document.querySelector('.observe-me');
observer.observe(target);
```
Ленивая загрузка изображений:
```javascript
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.add('loaded');
      observer.unobserve(img); // Прекратить наблюдение после загрузки
    }
  });
});
document.querySelectorAll('img[data-src]').forEach(img => {
  imageObserver.observe(img);
});
```
Бесконечная прокрутка: ```javascript
(visibilityStartTime) {
       const visibilityDuration = Date.now() - visibilityStartTime;
       console.log(`Элемент был виден ${visibilityDuration}мс`);
       visibilityStartTime = null;
     }
   });
 });
```
