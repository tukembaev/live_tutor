<!--
Формат файла для страницы /interview

# Категория
## Текст вопроса

- id: стабильный-id
- tags: тег-1, тег-2         (необязательно)
- level: junior|middle|senior  (необязательно)

Ответ — обычный markdown.
Внутри ответа не используй # и ## — только ### и ниже.
Между вопросами можно ставить ---, парсер его пропустит.

Источник: https://github.com/sudheerj/javascript-interview-questions (перевод на русский) (500 вопросов)
-->

# JavaScript

## Какими возможными способами можно создавать объекты в JavaScript

- id: sudheerj-js-001
- tags: javascript, what-are-the-possible-ways-to-create-obj
- level: junior

В JavaScript существует множество способов создания объектов, перечисленных ниже:

 1. **Синтаксис литерала объекта:**

 Синтаксис литерала объекта (или инициализатор объекта) представляет собой набор пар «имя‑значение», разделённых запятыми и заключённых в фигурные скобки.

       ```javascript
       var object = {
         name: "Sudheer",
         age: 34,
       };
       ```

 Значения свойств литерала объекта могут быть любого типа данных, включая массив, функцию и вложенный объект.

 **Примечание:** Это один из самых простых способов создания объекта, и он наиболее часто используется для создания простых, одноразовых объектов.

 2. **Конструктор Object:**

 Самый простой способ создать пустой объект — использовать конструктор `Object`. В настоящее время такой подход не рекомендуется.

       ```javascript
       var object = new Object();
       ```

 `Object()` — встроенная функция‑конструктор, поэтому ключевое слово «new» не требуется для создания обычных объектов. Приведённый выше фрагмент кода можно переписать так:

       ```javascript
       var object = Object();
       ```
 Однако `Object()` может использоваться как для создания обычного объекта, так и для преобразования заданного значения в соответствующий объект‑обёртку, тогда как `new Object()` специально предназначен для явного создания нового экземпляра объекта.
 
 3. **Метод create объекта:**

 Метод `create` объекта Object используется для создания нового объекта путём передачи в него указанного прототипа и свойств в качестве аргументов, т.е. этот приём полезен для создания новых объектов на основе существующих. Другими словами, он удобен для настройки **прототипного наследования**. Второй аргумент необязателен и используется для создания свойств в только что созданном объекте.

 Следующий код создаёт новый пустой объект, прототипом которого является null.

       ```javascript
       var object = Object.create(null);
       ```

 В следующем примере создаётся объект с дополнительными новыми свойствами.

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

 4. **Конструктор функции:**

 В этом подходе создаётся любая функция, к которой применяется оператор new для создания экземпляров объектов. Раньше это был основной способ реализации ООП на основе конструкторов до появления классов ES6.

       ```javascript
       function Person(name) {
         this.name = name;
         this.age = 21;
       }
       var object = new Person("Sudheer");
       ```
 5. **Конструктор функции с прототипом:**

 Это аналогично конструктору функции, но использует `prototype` для свойств и методов. Использование `prototype` означает, что методы и свойства разделяются между экземплярами, что экономит память и повышает производительность.

       ```javascript
       function Person() {}
       Person.prototype.name = "Sudheer";
       var object = new Person();
       ```

 Это эквивалентно созданию экземпляра с помощью метода `Object.create` с прототипом функции, а затем вызову этой функции с экземпляром и параметрами в качестве аргументов.

       ```javascript
       function func(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
       }

       var instance = new func(1, 2, 3);
       ```

 **(ИЛИ)**

       ```javascript
       function func(x, y, z) {
          this.x = x;
          this.y = y;
          this.z = z;
       }
       // Create a new instance using function prototype.
       var newInstance = Object.create(func.prototype);

       // Call the function
       var result = func.call(newInstance, 1, 2, 3);

       // If the result is a non-null object then use it otherwise just use the new instance.
       console.log(result && typeof result === 'object' ? result : newInstance);
       ```

 6. **Метод assign объекта:**

 Метод `Object.assign` используется для копирования всех свойств из одного или нескольких исходных объектов и их помещения в целевой объект. Обычно применяется для клонирования и объединения.

 Следующий код создаёт новый объект staff, копируя свойства его компании-работодателя и автомобиля, которым он владеет.

       ```javascript
       const orgObject = { company: "XYZ Corp" };
       const carObject = { name: "Toyota" };
       const staff = Object.assign({}, orgObject, carObject);
       ```

 7. **Синтаксис классов ES6:**

 ES6 вводит возможность class для создания объектов. Это синтаксический сахар над прототипной системой.

       ```javascript
       class Person {
         constructor(name) {
           this.name = name;
         }
       }

       var object = new Person("Sudheer");
       ```

 8. **Паттерн Singleton:**

 Синглтон — это объект, который может быть создан только один раз. Повторные вызовы его конструктора возвращают тот же экземпляр. Таким образом можно гарантировать, что случайно не будет создано несколько экземпляров.

 ##### Singleton с замыканием (классический паттерн JS)
        ```javascript
        const Singleton = (function () {
        let instance;

        function createInstance() {
          return { name: "Sudheer" };
        }

        return {
          getInstance: function () {
            if (!instance) {
              instance = createInstance();
            }
            return instance;
          }
        };
        })();

        // Usage
        const obj1 = Singleton.getInstance();
        const obj2 = Singleton.getInstance();

        console.log(obj1 === obj2); // true
        ```
 В современных JavaScript‑приложениях синглтоны обычно реализуются с помощью ES6‑модулей, благодаря их встроенному кэшированию, или замыканий для инкапсуляции состояния.

---

## Что такое цепочка прототипов

- id: sudheerj-js-002
- tags: javascript, what-is-a-prototype-chain
- level: junior

Цепочка прототипов — это ключевая концепция модели наследования в JavaScript. Она позволяет объектам наследовать свойства и методы от других объектов. Когда вы пытаетесь получить доступ к свойству или методу объекта, JavaScript сначала ищет его в самом объекте. Если не найдено, движок ищет внутреннюю ссылку `[[Prototype]]` объекта (доступную через `Object.getPrototypeOf(obj)` или устаревшее свойство `__proto__`) и продолжает поиск вверх по цепочке, пока не найдёт свойство или не достигнет конца (обычно `null`).

 Для объектов, созданных через функции‑конструкторы, цепочка прототипов начинается с экземпляра, затем ссылается на объект `.prototype` конструктора и продолжается оттуда. Например:

    ```javascript
    function Person() {}
    const person1 = new Person();

    console.log(Object.getPrototypeOf(person1) === Person.prototype); // true
    ```

 Этот механизм позволяет объектам делиться свойствами и методами, обеспечивая переиспользование кода и форму наследования.

 **Итоги:**

 * Цепочка прототипов обеспечивает наследование в JavaScript.
 * Если свойство не найдено в объекте, JavaScript ищет его в цепочке прототипов.
 * Прототип экземпляра объекта можно получить с помощью `Object.getPrototypeOf(obj)` или `__proto__`.
 * Прототип функции‑конструктора доступен через `Constructor.prototype`.
 * Цепочка заканчивается, когда прототип равен `null`.

 Цепочка прототипов между объектами выглядит следующим образом:
 
 ![Screenshot](images/prototype_chain.png)

---

## В чём разница между `call`, `apply` и `bind`

- id: sudheerj-js-003
- tags: javascript, what-is-the-difference-between-call-appl
- level: junior

В JavaScript `call`, `apply` и `bind` — это методы, позволяющие управлять контекстом (значение `this`) выполнения функции. Хотя их цели схожи, они различаются тем, как обрабатывают аргументы и когда вызывается функция.

 ---

 #### `call`

 - **Описание:** 
 Метод `call()` вызывает функцию сразу, позволяя указать значение `this` и передать аргументы по отдельности (через запятую).

 - **Синтаксис:** 
    ```js
    func.call(thisArg, arg1, arg2, ...)
    ```

 - **Пример:**
    ```js
    var employee1 = { firstName: "John", lastName: "Rodson" };
    var employee2 = { firstName: "Jimmy", lastName: "Baily" };

    function invite(greeting1, greeting2) {
      console.log(
        greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2
      );
    }

    invite.call(employee1, "Hello", "How are you?"); // Hello John Rodson, How are you?
    invite.call(employee2, "Hello", "How are you?"); // Hello Jimmy Baily, How are you?
    ```

 ---

 #### `apply`

 - **Описание:** 
 Метод `apply()` похож на `call()`, но принимает аргументы функции в виде массива (или массивоподобного объекта), а не отдельных аргументов.

 - **Синтаксис:** 
    ```js
    func.apply(thisArg, [argsArray])
    ```

 - **Пример:**
    ```js
    var employee1 = { firstName: "John", lastName: "Rodson" };
    var employee2 = { firstName: "Jimmy", lastName: "Baily" };

    function invite(greeting1, greeting2) {
      console.log(
        greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2
      );
    }

    invite.apply(employee1, ["Hello", "How are you?"]); // Hello John Rodson, How are you?
    invite.apply(employee2, ["Hello", "How are you?"]); // Hello Jimmy Baily, How are you?
    ```

 ---

 #### `bind`

 - **Описание:** 
 Метод `bind()` создаёт новую функцию с определённым значением `this` и, опционально, предустановленными начальными аргументами. В отличие от `call` и `apply`, `bind` **не** вызывает функцию сразу; вместо этого возвращает новую функцию, которую можно вызвать позже.

 - **Синтаксис:** 
    ```js
    var boundFunc = func.bind(thisArg[, arg1[, arg2[, ...]]])
    ```

 - **Пример:**
    ```js
    var employee1 = { firstName: "John", lastName: "Rodson" };
    var employee2 = { firstName: "Jimmy", lastName: "Baily" };

    function invite(greeting1, greeting2) {
      console.log(
        greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2
      );
    }

    var inviteEmployee1 = invite.bind(employee1);
    var inviteEmployee2 = invite.bind(employee2);

    inviteEmployee1("Hello", "How are you?"); // Hello John Rodson, How are you?
    inviteEmployee2("Hello", "How are you?"); // Hello Jimmy Baily, How are you?
    ```

 ---

 #### Итоги

 | Метод | Вызывает функцию сразу? | Как передаются аргументы | Возвращает |
 |--------|-------------------------------|----------------------------------|--------------|
 | `call` | Да | Список через запятую | Результат функции |
 | `apply`| Да | Массив или массивоподобный объект | Результат функции |
 | `bind` | Нет | (Опционально) предустановленные, затем остальные | Новая функция |

 ---

 ## Ключевые моменты

 - **`call`** и **`apply`** почти взаимозаменяемы; оба вызывают функцию сразу, но различаются способом передачи аргументов.
 - _Подсказка:_ «Call — для аргументов через запятую, Apply — для массива».
 - **`bind`** не выполняет функцию сразу. Вместо этого создаёт новую функцию с указанным значением `this` и опциональными аргументами, которую можно вызвать позже.

 - Используйте `call` или `apply`, когда нужно сразу вызвать функцию с определённым контекстом `this`. Используйте `bind`, когда нужно создать новую функцию с определённым контекстом `this` для последующего вызова.
 
 ---

---

## Что такое JSON и его основные операции

- id: sudheerj-js-004
- tags: javascript, what-is-json-and-its-common-operations
- level: junior

**JSON (JavaScript Object Notation)** — легковесный текстовый формат данных, использующий синтаксис объектов JavaScript для структурирования данных. Он был популяризирован Douglas Crockford и широко применяется для передачи данных между сервером и клиентом в веб-приложениях. Файлы JSON обычно имеют расширение `.json` и MIME-тип `application/json`. 

 #### Основные операции с JSON

 1. **Парсинг:** Преобразование строки в формате JSON в нативный объект JavaScript.
      ```js
      const obj = JSON.parse(jsonString);
      ```
 - Пример: 
        ```js
        const jsonString = '{"name":"John","age":30}';
        const obj = JSON.parse(jsonString);  // { name: "John", age: 30 }
        ```

 2. **Строковое представление:** Преобразование объекта JavaScript в строку в формате JSON, обычно используется для передачи или хранения данных.
      ```js
      const jsonString = JSON.stringify(object);
      ```
 - Пример: 
        ```js
        const obj = { name: "Jane", age: 25 };
        const jsonString = JSON.stringify(obj);  // '{"name":"Jane","age":25}'
        ```

---

## Для чего нужен метод slice массива

- id: sudheerj-js-005
- tags: javascript, what-is-the-purpose-of-the-array-slice-m
- level: junior

Метод `slice()` в JavaScript используется для извлечения части массива, возвращая новый массив с выбранными элементами. Он не изменяет исходный массив. Метод принимает два аргумента:

 - **start**: Индекс, с которого начинается извлечение (включительно).
 - **end** (необязательно): Индекс, до которого выполняется извлечение (не включая). Если не указан, извлечение продолжается до конца массива.

 Также можно использовать отрицательные индексы, которые считаются с конца массива.

 #### Примеры:

    ```js
    let arrayIntegers = [1, 2, 3, 4, 5];

    let arrayIntegers1 = arrayIntegers.slice(0, 2);    // [1, 2]
    let arrayIntegers2 = arrayIntegers.slice(2, 3);    // [3]
    let arrayIntegers3 = arrayIntegers.slice(4);       // [5]
    let arrayIntegers4 = arrayIntegers.slice(-3, -1);  // [3, 4]
    ```

 **Примечание:** 
 Метод `slice()` **не** изменяет (мутирует) исходный массив; вместо этого он возвращает новый массив с извлечёнными элементами.

---

## Для чего нужен метод splice массива

- id: sudheerj-js-006
- tags: javascript, what-is-the-purpose-of-the-array-splice-
- level: junior

Метод `splice()` в JavaScript используется для добавления, удаления или замены элементов в массиве. В отличие от `slice()`, который создаёт поверхностную копию и не изменяет исходный массив, `splice()` **изменяет исходный массив на месте** и возвращает массив удалённых элементов.

 #### Синтаксис

    ```javascript
    array.splice(start, deleteCount, item1, item2, ...)
    ```
 - **start:** Индекс, с которого начинаются изменения в массиве.
 - **deleteCount:** (Необязательно) Количество элементов для удаления. Если не указано, удаляются все элементы от start до конца массива.
 - **item1, item2, ...:** (Необязательно) Элементы для добавления в массив, начиная с позиции start.

 #### Примеры

    ```javascript
    let arrayIntegersOriginal1 = [1, 2, 3, 4, 5];
    let arrayIntegersOriginal2 = [1, 2, 3, 4, 5];
    let arrayIntegersOriginal3 = [1, 2, 3, 4, 5];

    // Удалить первые два элемента
    let arrayIntegers1 = arrayIntegersOriginal1.splice(0, 2); 
    // arrayIntegers1: [1, 2]
    // arrayIntegersOriginal1 (after): [3, 4, 5]

    // Удалить все элементы с индекса 3
    let arrayIntegers2 = arrayIntegersOriginal2.splice(3);     
    // arrayIntegers2: [4, 5]
    // arrayIntegersOriginal2 (after): [1, 2, 3]

    // Удалить 1 элемент на индексе 3, затем вставить "a", "b", "c" на этой позиции
    let arrayIntegers3 = arrayIntegersOriginal3.splice(3, 1, "a", "b", "c"); 
    // arrayIntegers3: [4]
    // arrayIntegersOriginal3 (after): [1, 2, 3, "a", "b", "c", 5]
    ```

 **Примечание:** 
 - Метод `splice()` **изменяет исходный массив**.
 - Он возвращает массив удалённых элементов (если таковые были).
 - Можно использовать для удаления и вставки элементов в одной операции.

---

## В чём разница между slice и splice

- id: sudheerj-js-007
- tags: javascript, what-is-the-difference-between-slice-and
- level: junior

Ключевые различия между методами `slice()` и `splice()` в массивах JavaScript:

 | `slice()` | `splice()` |
 | ------------------------------------------------- | --------------------------------------------------- |
 | **Не** изменяет исходный массив (неизменяемый) | Изменяет исходный массив (изменяемый) |
 | Возвращает **поверхностную копию** выбранных элементов | Возвращает массив **удалённых** элементов |
 | Используется для **извлечения** элементов из массива | Используется для **добавления**, **удаления** или **замены** элементов |
 | Синтаксис: `array.slice(start, end)` | Синтаксис: `array.splice(start, deleteCount, ...items)` |

 **Итог:** 
 - Используйте `slice()`, когда нужно скопировать или извлечь элементы без изменения исходного массива.
 - Используйте `splice()`, когда нужно добавить, удалить или заменить элементы и изменить исходный массив.

---

## Как сравнить Object и Map

- id: sudheerj-js-008
- tags: javascript, how-do-you-compare-object-and-map
- level: junior

**Объекты** и **Map** позволяют связать ключи с значениями, получать значения, удалять ключи и проверять наличие ключа. Исторически объекты использовались как Map, но есть несколько ключевых различий, которые в определённых сценариях делают `Map` лучшим выбором:

 | Свойство | Object | Map |
 |--------------------------|-----------------------------------------------------|----------------------------------------------------------|
 | **Типы ключей** | Допустимы только строки и символы | Любое значение может быть ключом (объекты, функции, примитивы) |
 | **Порядок ключей** | Ключи не упорядочены (в практике порядок вставки в основном сохраняется для строковых ключей, но не гарантирован) | Ключи упорядочены по вставке; итерация следует порядку вставки |
 | **Свойство size** | Нет встроенного способа получить количество ключей; нужно `Object.keys(obj).length` | Используйте свойство `.size` для количества записей |
 | **Итерируемость** | Не итерируется напрямую; нужны `Object.keys`, `Object.values` или `Object.entries` | Итерируется напрямую через `for...of`, `.keys()`, `.values()`, `.entries()` |
 | **Прототип** | Имеет цепочку прототипов; могут быть свойства по умолчанию, конфликтующие с пользовательскими ключами (можно избежать через `Object.create(null)`) | Не имеет прототипа, нет ключей по умолчанию |
 | **Производительность** | Может быть менее эффективен при частых добавлениях/удалениях | Оптимизирован для частых добавлений и удалений |
 | **Сериализация** | Легко сериализуется в JSON | Не сериализуется в JSON напрямую |

---

## В чём разница между операторами == и ===

- id: sudheerj-js-009
- tags: javascript, what-is-the-difference-between-and-opera
- level: junior

В JavaScript существует два типа операторов равенства:

 - **Нестрогое равенство (`==`, `!=`)**: Выполняет преобразование типов, если типы различаются, сравнивая значения после преобразования к общему типу.
 - **Строгое равенство (`===`, `!==`)**: Сравнивает значение и тип без преобразования типов.

 #### Строгое равенство (`===`)
 - Две строки строго равны, если имеют одинаковую последовательность символов и длину.
 - Два числа строго равны, если имеют одинаковое числовое значение.
 - **Особые случаи:**
 - `NaN === NaN` — `false`
 - `+0 === -0` — `true`
 - Два булевых значения строго равны, если оба `true` или оба `false`.
 - Два объекта строго равны, если ссылаются на **один и тот же объект** в памяти.
 - `null` и `undefined` **не** строго равны.

 #### Нестрогое равенство (`==`)
 - Преобразует операнды к одному типу перед сравнением.
 - `null == undefined` — `true`.
 - `"1" == 1` — `true`, потому что строка преобразуется в число.
 - `0 == false` — `true`, потому что `false` преобразуется в `0`.

 #### Примеры:

    ```javascript
    0 == false            // true      (loose equality, type coercion)
    0 === false           // false     (strict equality, different types)
    1 == "1"              // true      (string converted to number)
    1 === "1"             // false     (different types)
    null == undefined     // true      (special case)
    null === undefined    // false     (different types)
    '0' == false          // true      ('0' is converted to 0)
    '0' === false         // false     (different types)
    NaN == NaN            // false     (NaN is never equal to itself)
    NaN === NaN           // false
    [] == []              // false     (different array objects)
    [] === []             // false
    {} == {}              // false     (different object references)
    {} === {}             // false
    ```

---

## Что такое лямбда-выражения или стрелочные функции

- id: sudheerj-js-010
- tags: javascript, what-are-lambda-expressions-or-arrow-fun
- level: junior

**Стрелочные функции** (также называемые «лямбда-выражениями») предоставляют краткий синтаксис для записи функциональных выражений в JavaScript. Введённые в ES6, стрелочные функции часто короче и читабельнее, особенно для простых операций и callback-функций.

 #### Ключевые особенности:
 - Стрелочные функции **не** имеют собственных привязок `this`, `arguments`, `super` или `new.target`. Они наследуют их из окружающего (лексического) контекста.
 - Лучше всего подходят для не-методных функций, таких как callback или простые вычисления.
 - Стрелочные функции **не** могут использоваться как конструкторы и не имеют свойства `prototype`.
 - Также не могут использоваться с `new`, `yield` или как генераторы.

 #### Примеры синтаксиса:

    ```javascript
    const arrowFunc1 = (a, b) => a + b;    // Multiple parameters, returns a + b
    const arrowFunc2 = a => a * 10;        // Single parameter (parentheses optional), returns a * 10
    const arrowFunc3 = () => {};           // No parameters, returns undefined
    const arrowFunc4 = (a, b) => {
      // Multiple statements require curly braces and explicit return
      const sum = a + b;
      return sum * 2;
    };
    ```

---

## Что такое функция первого класса (first-class function)

- id: sudheerj-js-011
- tags: javascript, what-is-a-first-class-function
- level: junior

В JavaScript **функции первого класса (first-class citizens)** означают, что функции обрабатываются как любые другие переменные. Это значит:

 1. Можно присвоить функцию переменной.
 2. Можно передать функцию как аргумент другой функции.
 3. Можно вернуть функцию из другой функции.

 Эта возможность обеспечивает мощные паттерны: callback, функции высшего порядка, обработка событий и функциональное программирование в JavaScript.
 
 Например, функция handler ниже присваивается переменной и передаётся как аргумент методу `addEventListener`.

    ```javascript
    const handler = () => console.log("This is a click handler function");
    document.addEventListener("click", handler);
    ```

---

## Что такое функция первого порядка (first-order function)

- id: sudheerj-js-012
- tags: javascript, what-is-a-first-order-function
- level: junior

Функция первого порядка — функция, которая не принимает другую функцию как аргумент и не возвращает функцию как результат. Это обычная функция, работающая с примитивными или не-функциональными значениями.

    ```javascript
    const firstOrder = () => console.log("I am a first order function!");
    ```

---

## Что такое функция высшего порядка (higher-order function)

- id: sudheerj-js-013
- tags: javascript, what-is-a-higher-order-function
- level: junior

Функция высшего порядка — функция, которая принимает другую функцию как аргумент, возвращает функцию как результат, или и то и другое. Эта концепция — основа функциональных возможностей JavaScript и широко используется для модульного, переиспользуемого и выразительного кода.

 Синтаксическая структура функции высшего порядка объяснена на примере:

      ```javascript
      // Функция первого порядка (не принимает и не возвращает другую функцию)
      const firstOrderFunc = () => 
        console.log("Hello, I am a first-order function");

      // Функция высшего порядка (принимает функцию как аргумент)
      const higherOrder = (callback) => callback();

      // Передача функции первого порядка в функцию высшего порядка
      higherOrder(firstOrderFunc);
      ```

 В этом примере:

 1. `firstOrderFunc` — обычная (функция первого порядка) функция.

 2. `higherOrder` — функция высшего порядка, потому что принимает другую функцию как аргумент.

 3. `firstOrderFunc` также называется **callback-функцией**, потому что передаётся и выполняется другой функцией.

---

## Что такое унарная функция (unary function)

- id: sudheerj-js-014
- tags: javascript, what-is-a-unary-function
- level: junior

Унарная функция (также **монадическая** функция) — функция, которая **принимает ровно один аргумент**. Термин «унарная» просто указывает на арность функции — количество аргументов.

 Пример унарной функции:

    ```javascript
    const unaryFunction = (a) => console.log(a + 10); // This will add 10 to the input and log the result
    unaryFunction(5); // Output: 15
    ```
 В этом примере:

 - `unaryFunction` принимает один параметр `a`, что делает её унарной функцией.
 - Она выполняет простую операцию: добавляет 10 к входному значению и выводит результат.

---

## Что такое каррирование (currying)

- id: sudheerj-js-015
- tags: javascript, what-is-the-currying-function
- level: senior

**Каррирование** — процесс преобразования функции с **несколькими аргументами** в последовательность **вложенных функций**, каждая из которых принимает **только один аргумент**.

 Эта концепция названа в честь математика **Haskell Curry** и часто используется в функциональном программировании для повышения модульности и переиспользования.

 ## До каррирования (обычная n-арная функция)

    ```javascript
    const multiArgFunction = (a, b, c) => a + b + c;

    console.log(multiArgFunction(1, 2, 3)); // Output: 6
    ```
 Это стандартная функция, принимающая три аргумента одновременно.

 ## После каррирования (цепочка унарных функций)
    ```javascript
    const curryUnaryFunction = (a) => (b) => (c) => a + b + c;

    console.log(curryUnaryFunction(1));       // Returns: function (b) => ...
    console.log(curryUnaryFunction(1)(2));    // Returns: function (c) => ...
    console.log(curryUnaryFunction(1)(2)(3)); // Output: 6

    ```
 Каждая функция в цепочке принимает один аргумент и возвращает следующую функцию, пока все аргументы не будут предоставлены и вычислен финальный результат.

 ## Преимущества каррирования
 - Улучшает переиспользование кода
 → Можно частично применять функции с известными аргументами.

 - Улучшает функциональную композицию
 → Легче составлять маленькие чистые функции.

 - Способствует чистому, модульному коду
 → Логику можно разбить на маленькие функции с одной ответственностью.

---

## Что такое чистая функция (pure function)

- id: sudheerj-js-016
- tags: javascript, what-is-a-pure-function
- level: junior

**Чистая функция** — функция, результат которой зависит только от входных аргументов и не создаёт побочных эффектов. При одних и тех же входных данных чистая функция всегда возвращает один и тот же результат и не изменяет внешнее состояние или данные.

 Пример различия между чистой и нечистой функциями:

 #### Пример: чистые и нечистые функции

    ```javascript
    // Impure Function
    let numberArray = [];
    const impureAddNumber = (number) => numberArray.push(number);

    // Pure Function
    const pureAddNumber = (number) => (inputArray) =>
      inputArray.concat([number]);

    // Usage
    console.log(impureAddNumber(6)); // returns 1
    console.log(numberArray);        // returns [6]

    console.log(pureAddNumber(7)(numberArray)); // returns [6, 7]
    console.log(numberArray);                   // remains [6]
    ```
 - `impureAddNumber` изменяет внешнюю переменную numberArray и возвращает новую длину массива, что делает её нечистой.
 - `pureAddNumber` создаёт новый массив с добавленным числом и не изменяет исходный массив, что делает её чистой.

---

## Каковы преимущества чистых функций

- id: sudheerj-js-017
- tags: javascript, what-are-the-benefits-of-pure-functions
- level: junior

Основные преимущества чистых функций:

 - **Простое тестирование:** Поскольку результат зависит только от входных данных, чистые функции легко тестировать.
 - **Предсказуемость:** Отсутствие скрытых побочных эффектов упрощает понимание поведения.
 - **Неизменяемость:** Чистые функции соответствуют практикам ES6, например предпочтению `const` вместо `let`, что делает код безопаснее и удобнее в сопровождении.
 - **Без побочных эффектов:** Уменьшает ошибки, связанные с общим состоянием или мутацией.

---

## Для чего нужен ключевое слово let

- id: sudheerj-js-018
- tags: javascript, what-is-the-purpose-of-the-let-keyword
- level: junior

Ключевое слово `let` в JavaScript используется для объявления **локальной переменной с блочной областью видимости**. Переменные, объявленные с `let`, доступны только внутри блока, оператора или выражения, где они определены. Это значительное улучшение по сравнению с `var`, который имеет область видимости функции (или глобальную, если объявлен вне функции) и не учитывает блочную область.

 #### Ключевые особенности `let`:
 - **Блочная область видимости:** Переменная существует только внутри ближайшего окружающего блока (например, внутри `{}`).
 - **Без проблем с hoisting:** Объявления `let` поднимаются, но не инициализируются до выполнения кода, где они определены. Доступ до объявления вызывает ReferenceError (временная мёртвая зона).
 - **Без повторного объявления:** Одна и ту же переменную не может быть объявлена дважды в одной области видимости с `let`.

 #### Пример:

    ```javascript
    let counter = 30;
    if (counter === 30) {
      let counter = 31;
      console.log(counter); // Output: 31 (block-scoped variable inside if-block)
    }
    console.log(counter); // Output: 30 (outer variable, unaffected by inner block)
    ```

 В этом примере `counter` внутри блока `if` — отдельная переменная от внешней. Ключевое слово `let` гарантирует, что обе имеют свою область видимости.

 Итого: используйте `let`, когда переменные должны быть ограничены блоком, в котором они определены, предотвращая случайные перезаписи и ошибки связанные с областью видимости.

---

## В чём разница между let и var

- id: sudheerj-js-019
- tags: javascript, what-is-the-difference-between-let-and-v
- level: junior

Различия в табличном формате:

 | var | let |
 | -------------------------------------------------------------- | --------------------------------------------- |
 | Доступен с самого начала JavaScript | Введён в ES6 |
 | Имеет область видимости функции | Имеет блочную область видимости |
 | Объявление поднимается, инициализируется как undefined | Поднимается, но не инициализируется |
 | Можно повторно объявить переменную в той же области видимости | Нельзя повторно объявить переменную |

 Пример различия:

    ```javascript
    function userDetails(username) {
      if (username) {
        console.log(salary); // undefined due to hoisting
        console.log(age); // ReferenceError: Cannot access 'age' before initialization
        let age = 30;
        var salary = 10000;
      }
      console.log(salary); //10000 (accessible due to function scope)
      console.log(age); //error: age is not defined(due to block scope)
    }
    userDetails("John");
    ```

---

## Почему для ключевого слова выбрано имя let

- id: sudheerj-js-020
- tags: javascript, what-is-the-reason-to-choose-the-name-le
- level: junior

Ключевое слово `let` выбрано, потому что оно происходит из математической нотации, где «let» используется для введения новых переменных (например, «let x = 5»). Этот термин был принят в ранних языках программирования, таких как Scheme и BASIC, что установило традицию в информатике. JavaScript следует этой конвенции, используя `let` для объявления переменных с блочной областью видимости, предоставляя современную альтернативу `var`. Это делает язык более понятным для программистов из других языков и соответствует математической практике присваивания переменных.

---

## Как повторно объявить переменные в switch без ошибки

- id: sudheerj-js-021
- tags: javascript, how-do-you-redeclare-variables-in-a-swit
- level: junior

При попытке повторно объявить переменные с `let` или `const` в нескольких `case` ветках `switch` вы получите SyntaxError. Это происходит потому, что в JavaScript все `case` внутри `switch` разделяют одну блочную область видимости. Например:
 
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
 
 Чтобы избежать этой ошибки, можно создать новую блочную область видимости в каждой `case` ветке, обернув код в фигурные скобки `{}`. Так каждое объявление `let` или `const` будет ограничено только этим блоком, и ошибки повторного объявления не будет:
 
    ```javascript
    let counter = 1;
    switch (x) {
      case 0: {
        let name;
        // код для case 0
        break;
      }
      case 1: {
        let name; // No SyntaxError
        // код для case 1
        break;
      }
    }
    ```
 
 Итого: для безопасного повторного объявления переменных в разных ветках switch оберните код каждой ветки в свой блок с фигурными скобками. Это гарантирует, что каждое объявление переменной ограничено своей веткой.

---

## Что такое временная мёртвая зона (Temporal Dead Zone)

- id: sudheerj-js-022
- tags: javascript, what-is-the-temporal-dead-zone
- level: junior

**Временная мёртвая зона (TDZ)** — период между началом блока и точкой, где переменная, объявленная с `let` или `const`, инициализируется. В это время переменная существует в области видимости, но **не может быть использована**, и попытка доступа вызывает `ReferenceError`.
 
 Это поведение из спецификации **ES6 (ECMAScript 2015)** и применяется **только к переменным с `let` и `const`**, не к `var`. Переменные с `var` **поднимаются** и инициализируются как `undefined`, поэтому доступ до объявления не вызывает ошибку, хотя может привести к неожиданным результатам.
 
 #### Пример
 
    ```javascript
    function someMethod() {
        console.log(counter1); // Output: undefined (due to var hoisting)
        console.log(counter2); // Throws ReferenceError (TDZ for let)
    
        var counter1 = 1;
        let counter2 = 2;
    }
    ```

---

## Что такое IIFE (Immediately Invoked Function Expression)

- id: sudheerj-js-023
- tags: javascript, what-is-an-iife-immediately-invoked-func
- level: junior

IIFE (Immediately Invoked Function Expression) — функция JavaScript, которая выполняется сразу после определения. Её сигнатура выглядит так:

    ```javascript
    (function () {
      // logic here
    })();
    ```

 Основная причина использования IIFE — получение приватности данных, потому что переменные, объявленные внутри IIFE, недоступны извне. Если попытаться получить доступ к переменным из IIFE, будет ошибка:

    ```javascript
    (function () {
      var message = "IIFE";
      console.log(message);
    })();
    console.log(message); //Error: message is not defined
    ```

---

## Как кодировать и декодировать URL в JavaScript?

- id: sudheerj-js-024
- tags: javascript, how-do-you-decode-or-encode-a-url-in-jav
- level: junior

Функция `encodeURI()` используется для кодирования URL. Она принимает строку URL как параметр и возвращает закодированную строку.
 Функция `decodeURI()` используется для декодирования URL. Она принимает закодированную строку URL как параметр и возвращает декодированную строку.

 **Примечание:** Если нужно закодировать символы такие как `/ ? : @ & = + $ #`, используйте `encodeURIComponent()`.

    ```javascript
    let uri = "employeeDetails?name=john&occupation=manager";
    let encoded_uri = encodeURI(uri);
    let decoded_uri = decodeURI(encoded_uri);
    ```

---

## Что такое мемоизация (memoization)

- id: sudheerj-js-025
- tags: javascript, what-is-memoization
- level: senior

Мемоизация — техника функционального программирования, которая повышает производительность функции за счёт кэширования ранее вычисленных результатов. При каждом вызове мемоизированной функции её параметры используются как ключ кэша. Если данные есть в кэше, они возвращаются без выполнения всей функции. Иначе функция выполняется, и результат добавляется в кэш.
 Пример функции сложения с мемоизацией:

    ```javascript
    const memoizeAddition = () => {
      let cache = {};
      return (value) => {
        if (value in cache) {
          console.log("Fetching from cache");
          return cache[value]; // Here, cache.value cannot be used as property name starts with the number which is not a valid JavaScript  identifier. Hence, can only be accessed using the square bracket notation.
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
    console.log(addition(20)); //output: 40 calculated
    console.log(addition(20)); //output: 40 cached
    ```

---

## Что такое поднятие (hoisting)

- id: sudheerj-js-026
- tags: javascript, what-is-hoisting
- level: junior

Поднятие (hoisting) — стандартное поведение JavaScript, при котором **объявления переменных и функций** перемещаются в начало их области видимости перед выполнением кода. Это позволяет обращаться к некоторым переменным и функциям до их определения в коде.

Пример поднятия переменной:

```
console.log(message); // Output: undefined
var message = "The variable has been hoisted";
```

```
var message;
console.log(message); // undefined
message = "The variable has been hoisted";
```

Пример поднятия функции:

```
message("Good morning"); // Output: Good morning

function message(name) {
  console.log(name);
}
```

Благодаря поднятию функции можно использовать до их объявления.

---

## Что такое классы в ES6

- id: sudheerj-js-027
- tags: javascript, what-are-classes-in-es6
- level: junior

В ES6 классы JavaScript в основном являются синтаксическим сахаром над существующим прототипным наследованием.
 Например, прототипное наследование, записанное через функциональное выражение:

    ```javascript
    function Bike(model, color) {
      this.model = model;
      this.color = color;
    }

    Bike.prototype.getDetails = function () {
      return this.model + " bike has" + this.color + " color";
    };
    ```

 Тогда как классы ES6 можно определить как альтернативу:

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

---

## Что такое замыкания (closures)

- id: sudheerj-js-028
- tags: javascript, what-are-closures
- level: junior

Замыкание — сочетание функции, «упакованной» вместе с её лексическим окружением, в котором эта функция была объявлена. Это внутренняя функция, которая имеет доступ к переменным, функциям и другим данным внешней (окружающей) функции даже после завершения её выполнения. Замыкание имеет три цепочки областей видимости:

 1. Собственная область — переменные между фигурными скобками
 2. Переменные внешней функции
 3. Глобальные переменные

 Пример концепции замыкания:

    ```javascript
    function Welcome(name) {
      var greetingInfo = function (message) {
        console.log(message + " " + name);
      };
      return greetingInfo;
    }
    var myFunction = Welcome("John");
    myFunction("Welcome "); //Output: Welcome John
    myFunction("Hello Mr."); //output: Hello Mr. John
    ```

 Как видно из кода выше, внутренняя функция (greetingInfo) имеет доступ к переменным области видимости внешней функции (Welcome) даже после того, как внешняя функция завершила выполнение.

---

## Что такое модули

- id: sudheerj-js-029
- tags: javascript, what-are-modules
- level: junior

Модули — небольшие независимые, переиспользуемые фрагменты кода, а также основа многих паттернов проектирования в JavaScript. Большинство модулей JavaScript экспортируют литерал объекта, функцию или конструктор.

---

## Зачем нужны модули

- id: sudheerj-js-030
- tags: javascript, why-do-you-need-modules
- level: junior

Преимущества использования модулей в экосистеме JavaScript:

 1. Удобство сопровождения
 2. Переиспользование
 3. Пространства имён

---

## Что такое область видимости (scope) в JavaScript

- id: sudheerj-js-031
- tags: javascript, what-is-scope-in-javascript
- level: junior

Область видимости — доступность переменных, функций и объектов в определённой части кода во время выполнения. Другими словами, область видимости определяет видимость переменных и других ресурсов в разных частях кода.

---

## Что такое Service Worker

- id: sudheerj-js-032
- tags: javascript, what-is-a-service-worker
- level: senior

Service worker — по сути скрипт (файл JavaScript), который выполняется в фоне, отдельно от веб-страницы, и предоставляет функции, не требующие страницы или взаимодействия с пользователем. Основные возможности: богатый offline-опыт (offline-first), периодическая фоновая синхронизация, push-уведомления, перехват и обработка сетевых запросов и программное управление кэшем ответов.

---

## Как манипулировать DOM через service worker

- id: sudheerj-js-033
- tags: javascript, how-do-you-manipulate-dom-using-a-servic
- level: senior

Service worker не может обращаться к DOM напрямую. Но он может общаться со страницами, которые он контролирует, отвечая на сообщения через интерфейс `postMessage`, и эти страницы могут манипулировать DOM.

---

## Как сохранить данные между перезапусками Service Worker

- id: sudheerj-js-034
- tags: javascript, how-do-you-reuse-information-across-serv
- level: senior

Проблема service worker в том, что он завершается при неиспользовании и перезапускается при следующей необходимости, поэтому на глобальное состояние в обработчиках `onfetch` и `onmessage` полагаться нельзя. В этом случае service workers имеют доступ к IndexedDB API для сохранения и повторного использования данных после перезапуска.

---

## Что такое IndexedDB

- id: sudheerj-js-035
- tags: javascript, what-is-indexeddb
- level: senior

IndexedDB — низкоуровневый API для клиентского хранения больших объёмов структурированных данных, включая файлы и blob. Этот API использует индексы для высокопроизводительного поиска данных.

---

## Что такое web storage

- id: sudheerj-js-036
- tags: javascript, what-is-web-storage
- level: junior

Web storage — API, позволяющий браузерам локально хранить пары ключ/значение в браузере пользователя, более удобным способом, чем cookies. Web storage предоставляет два механизма хранения данных на клиенте:

 1. **Local storage:** Сохраняет данные для текущего origin без срока истечения.
 2. **Session storage:** Сохраняет данные на одну сессию; данные теряются при закрытии вкладки браузера.

---

## Что такое postMessage

- id: sudheerj-js-037
- tags: javascript, what-is-a-post-message
- level: junior

postMessage — метод, обеспечивающий кросс-доменную связь между объектами Window (например, между страницей и pop-up, который она открыла, или между страницей и встроенным iframe). Обычно скрипты на разных страницах могут обращаться к друг другу только если страницы следуют политике same-origin (одинаковый протокол, порт и хост).

---

## Что такое Cookie

- id: sudheerj-js-038
- tags: javascript, what-is-a-cookie
- level: junior

Cookie — фрагмент данных, сохранённый на компьютере для доступа браузером. Cookies сохраняются как пары ключ/значение.
 Например, можно создать cookie с именем username:

    ```javascript
    document.cookie = "username=John";
    ```

 ![Screenshot](images/cookie.png)

---

## Зачем нужны Cookie

- id: sudheerj-js-039
- tags: javascript, why-do-you-need-a-cookie
- level: junior

Cookies используются для сохранения информации о профиле пользователя (например, username). Процесс включает два шага:

 1. Когда пользователь посещает страницу, профиль может быть сохранён в cookie.
 2. При следующем посещении cookie «помнит» профиль пользователя.

---

## Какие опции доступны для cookie

- id: sudheerj-js-040
- tags: javascript, what-are-the-options-in-a-cookie
- level: junior

Доступны следующие опции для cookie:

 1. По умолчанию cookie удаляется при закрытии браузера, но можно изменить это поведение, задав дату истечения (в UTC).

    ```javascript
    document.cookie = "username=John; expires=Sat, 8 Jun 2019 12:00:00 UTC";
    ```

 2. По умолчанию cookie принадлежит текущей странице. Но можно указать браузеру, к какому пути принадлежит cookie, используя параметр path.

    ```javascript
    document.cookie = "username=John; path=/services";
    ```

---

## Как удалить cookie

- id: sudheerj-js-041
- tags: javascript, how-do-you-delete-a-cookie
- level: junior

Cookie можно удалить, установив дату истечения в прошлое. В этом случае значение cookie не нужно указывать.
 Например, можно удалить cookie username на текущей странице:

    ```javascript
    document.cookie =
      "username=; expires=Fri, 07 Jun 2019 00:00:00 UTC; path=/;";
    ```

 **Примечание:** Нужно указать опцию path cookie, чтобы удалить правильный cookie. Некоторые браузеры не позволяют удалить cookie без параметра path.

---

## Различия между cookie, local storage и session storage

- id: sudheerj-js-042
- tags: javascript, what-are-the-differences-between-cookie-
- level: junior

Различия между cookie, local storage и session storage:

 | Свойство | Cookie | Local storage | Session storage |
 | --------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------- |
 | Доступ на клиенте или сервере | На сервере и клиенте. HTTP-заголовок `set-cookie` используется сервером для отправки cookie пользователю. | Только на клиенте | Только на клиенте |
 | Срок действия | Настраивается вручную через Expires | До удаления | До закрытия вкладки |
 | Поддержка SSL | Поддерживается | Не поддерживается | Не поддерживается |
 | Максимальный размер | 4 КБ | 5 МБ | 5 МБ |
 | Доступ из | Любого окна | Любого окна | Той же вкладки |
 | Отправка с запросами | Да | Нет | Нет |

---

## Главное различие между localStorage и sessionStorage

- id: sudheerj-js-043
- tags: javascript, what-is-the-main-difference-between-loca
- level: junior

LocalStorage аналогичен SessionStorage, но данные сохраняются даже при закрытии и повторном открытии браузера (нет срока истечения), тогда как в sessionStorage данные очищаются при завершении сессии страницы.

---

## Как получить доступ к web storage

- id: sudheerj-js-044
- tags: javascript, how-do-you-access-web-storage
- level: junior

Объект Window реализует `WindowLocalStorage` и `WindowSessionStorage` с свойствами `localStorage` (window.localStorage) и `sessionStorage` (window.sessionStorage) соответственно. Эти свойства создают экземпляр Storage, через который можно устанавливать, получать и удалять данные для конкретного домена и типа хранения (session или local).
 Например, чтение и записи в local storage:

    ```javascript
    localStorage.setItem("logo", document.getElementById("logo").value);
    localStorage.getItem("logo");
    ```

---

## Какие методы доступны в session storage

- id: sudheerj-js-045
- tags: javascript, what-are-the-methods-available-on-sessio
- level: junior

session storage предоставляет методы для чтения, записи и очистки данных сессии:

    ```javascript
    // Сохранить данные в sessionStorage
    sessionStorage.setItem("key", "value");

    // Получить данные из sessionStorage
    let data = sessionStorage.getItem("key");

    // Удалить данные из sessionStorage
    sessionStorage.removeItem("key");

    // Удалить все данные из sessionStorage
    sessionStorage.clear();
    ```

---

## Что такое событие storage и его обработчик

- id: sudheerj-js-046
- tags: javascript, what-is-a-storage-event-and-its-event-ha
- level: junior

StorageEvent — событие, которое срабатывает при изменении области хранения в контексте другого документа. Свойство onstorage — EventHandler для обработки событий хранилища.
 Синтаксис:

    ```javascript
    window.onstorage = functionRef;
    ```

 Пример использования onstorage, который логирует ключ и значения хранилища:

    ```javascript
    window.onstorage = function (e) {
      console.log(
        "The " +
          e.key +
          " key has been changed from " +
          e.oldValue +
          " to " +
          e.newValue +
          "."
      );
    };
    ```

---

## Зачем нужен web storage

- id: sudheerj-js-047
- tags: javascript, why-do-you-need-web-storage
- level: junior

Web storage более безопасен, и большие объёмы данных можно хранить локально без влияния на производительность сайта. Информация никогда не передаётся на сервер. Это более рекомендуемый подход, чем cookies.

---

## Как проверить поддержку web storage в браузере

- id: sudheerj-js-048
- tags: javascript, how-do-you-check-web-storage-browser-sup
- level: junior

Перед использованием web storage нужно проверить поддержку localStorage и sessionStorage:

    ```javascript
    if (typeof Storage !== "undefined") {
      // Код для localStorage/sessionStorage.
    } else {
      // Web Storage не поддерживается.
    }
    ```

---

## Как проверить поддержку web workers в браузере

- id: sudheerj-js-049
- tags: javascript, how-do-you-check-web-workers-browser-sup
- level: senior

Перед использованием web workers нужно проверить поддержку браузера:

    ```javascript
    if (typeof Worker !== "undefined") {
      // код для поддержки Web Worker.
    } else {
      // Web Worker не поддерживается.
    }
    ```

---

## Пример web worker

- id: sudheerj-js-050
- tags: javascript, give-an-example-of-a-web-worker
- level: senior

Для примера с счётчиком выполните следующие шаги:

 1. Создайте файл Web Worker: напишите скрипт для увеличения счётчика. Назовём его counter.js

    ```javascript
    let i = 0;

    function timedCount() {
      i = i + 1;
      postMessage(i);
      setTimeout("timedCount()", 500);
    }

    timedCount();
    ```

 Здесь метод postMessage() используется для отправки сообщения обратно на HTML-страницу

 2. Создайте объект Web Worker: можно создать web worker, проверив поддержку браузера. Назовём этот файл web_worker_example.js

    ```javascript
    if (typeof w == "undefined") {
      w = new Worker("counter.js");
    }
    ```

 и можно получать сообщения от web worker:

    ```javascript
    w.onmessage = function (event) {
      document.getElementById("message").innerHTML = event.data;
    };
    ```

 3. Завершение Web Worker:
 Web workers продолжают слушать сообщения (даже после завершения внешнего скрипта), пока не будут завершены. Метод terminate() завершает прослушивание сообщений.

    ```javascript
    w.terminate();
    ```

 4. Повторное использование Web Worker: если установить переменную worker в undefined, код можно использовать повторно

    ```javascript
    w = undefined;
    ```

---

## Ограничения web workers на DOM

- id: sudheerj-js-051
- tags: javascript, what-are-the-restrictions-of-web-workers
- level: senior

Web Workers не имеют доступа к следующим объектам JavaScript, так как они определены во внешних файлах:

 1. Объект Window
 2. Объект Document
 3. Объект Parent

---

## Что такое Promise

- id: sudheerj-js-052
- tags: javascript, what-is-a-promise
- level: junior

**Promise** — объект JavaScript, представляющий итоговое завершение (или отказ) асинхронной операции и её результирующее значение. Он действует как заполнитель значения, которое может быть ещё недоступно, но будет получено в будущем.

 Promise может быть в одном из **трёх состояний**:
 - `pending`: Начальное состояние, ни выполнено, ни отклонено.
 - `fulfilled`: Операция успешно завершена.
 - `rejected`: Операция не завершена (например, сетевая ошибка).

 #### Синтаксис Promise

    ```javascript
    const promise = new Promise(function (resolve, reject) {
      // Выполнить асинхронную операцию
    });
    ```
 #### Пример: создание и использование Promise
    ```javascript
    const promise = new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve("I'm a Promise!");
      }, 5000);
    });

    promise
      .then((value) => console.log(value)) // Logs after 5 seconds: "I'm a Promise!"
      .catch((error) => console.error(error))  // Handles any rejection
      .finally(() => console.log("Done"));     // Runs regardless of success or failure
    ```
 В примере выше:

 * `Promise` создан для асинхронной операции с callback `resolve` и `reject`.
 * `setTimeout` разрешает promise со значением через 5 секунд.
 * `.then()`, `.catch()` и `.finally()` обрабатывают успех, ошибки и завершение соответственно.

 Схема работы promise:

 ![Screenshot](images/promises.png)

---

## Зачем нужен Promise

- id: sudheerj-js-053
- tags: javascript, why-do-you-need-a-promise
- level: junior

Promises **используются для обработки асинхронных операций**, особенно в JavaScript, где часто работают неблокирующие операции: сетевые запросы, файловый I/O, таймеры. При асинхронной операции результат не возвращается сразу; операция выполняется в фоне и предоставляет результат позже. Без структурированного подхода это сложно организовать.

 Promises используются для:

 1. **Обработки асинхронных операций**.
 2. **Более чистой альтернативы callback-функциям**.
 3. **Избежания callback hell**.
 4. **Улучшения читаемости и сопровождаемости кода**.

---

## Объясните три состояния Promise

- id: sudheerj-js-054
- tags: javascript, explain-the-three-states-of-promise
- level: junior

Promise имеет три состояния:

 1. **Pending:** Начальное состояние до начала операции
 2. **Fulfilled:** Операция успешно завершена
 3. **Rejected:** Операция не завершена; в этом случае выбрасывается ошибка

---

## Что такое callback-функция

- id: sudheerj-js-055
- tags: javascript, what-is-a-callback-function
- level: junior

Callback-функция — функция, переданная в другую функцию как аргумент. Эта функция вызывается внутри внешней функции для завершения действия.
 Простой пример использования callback:

    ```javascript
    function callbackFunction(name) {
      console.log("Hello " + name);
    }

    function outerFunction(callback) {
      let name = prompt("Please enter your name.");
      callback(name);
    }

    outerFunction(callbackFunction);
    ```

---

## Зачем нужны callback-функции

- id: sudheerj-js-056
- tags: javascript, why-do-we-need-callbacks
- level: junior

Callback-функции нужны, потому что JavaScript — событийно-ориентированный язык. Вместо ожидания ответа JavaScript продолжает выполнение, слушая другие события.
 Пример: первая функция вызывает API (симулировано через setTimeout), вторая логирует сообщение.

    ```javascript
    function firstFunction() {
      // Симуляция задержки кода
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

 Как видно из вывода, JavaScript не ждал ответа первой функции, и остальной код выполнился. Callback используют, чтобы определённый код не выполнялся, пока другой код не завершит выполнение.

---

## Что такое callback hell

- id: sudheerj-js-057
- tags: javascript, what-is-a-callback-hell
- level: junior

Callback Hell — антипаттерн с множеством вложенных callback, который затрудняет чтение и отладку при работе с асинхронной логикой. Callback hell выглядит так:

    ```javascript
    async1(function(){
        async2(function(){
            async3(function(){
                async4(function(){
                    ....
                });
            });
        });
    });
    ```

---

## Что такое server-sent events (SSE)

- id: sudheerj-js-058
- tags: javascript, what-are-server-sent-events
- level: junior

Server-sent events (SSE) — технология server push, позволяющая браузеру получать автоматические обновления с сервера через HTTP без polling. Это односторонний канал — события идут только с сервера к клиенту. Используется в обновлениях Facebook/Twitter/X, ценах акций, новостных лентах и т.д.

---

## Как получать уведомления server-sent events

- id: sudheerj-js-059
- tags: javascript, how-do-you-receive-server-sent-event-not
- level: junior

Объект EventSource используется для получения уведомлений server-sent events. Например, можно получать сообщения с сервера:

    ```javascript
    if (typeof EventSource !== "undefined") {
      var source = new EventSource("sse_generator.js");
      source.onmessage = function (event) {
        document.getElementById("output").innerHTML += event.data + "<br>";
      };
    }
    ```

---

## Как проверить поддержку server-sent events (SSE) в браузере

- id: sudheerj-js-060
- tags: javascript, how-do-you-check-browser-support-for-ser
- level: junior

Перед использованием server-sent events можно проверить поддержку браузера следующим образом:

    ```javascript
    if (typeof EventSource !== "undefined") {
      // Server-sent events supported. Let's have some code here!
    } else {
      // No server-sent events supported
    }
    ```

---

## Какие события доступны для server sent events

- id: sudheerj-js-061
- tags: javascript, what-are-the-events-available-for-server
- level: junior

Ниже список событий, доступных для server sent events:
 | Event | Описание |
 |---- | ---------
 | onopen | Используется при открытии соединения с сервером |
 | onmessage | Используется при получении сообщения |
 | onerror | Возникает при ошибке |

---

## Основные правила promise

- id: sudheerj-js-062
- tags: javascript, what-are-the-main-rules-of-promise
- level: junior

Promise должен следовать определённому набору правил:

 1. Promise — объект, предоставляющий стандартный метод `.then()`
 2. Pending promise может перейти в состояние fulfilled или rejected
 3. Fulfilled или rejected promise settled и не может перейти в другое состояние
 4. После завершения promise значение не может измениться

---

## Что такое callback в callback

- id: sudheerj-js-063
- tags: javascript, what-is-callback-in-callback
- level: junior

Можно вкладывать один callback в другой, чтобы выполнять действия последовательно. Это называется «callback в callback». Осторожно: слишком много уровней вложенности приводит к [Callback hell](https://github.com/sudheerj/javascript-interview-questions?tab=readme-ov-file#what-is-a-callback-hell)

    ```javascript
    loadScript("/script1.js", function (script) {
      console.log("first script is loaded");

      loadScript("/script2.js", function (script) {
        console.log("second script is loaded");

        loadScript("/script3.js", function (script) {
          console.log("third script is loaded");
          // after all scripts are loaded
        });
      });
    });
    ```

---

## Что такое promise chaining

- id: sudheerj-js-064
- tags: javascript, what-is-promise-chaining
- level: junior

Выполнение последовательности асинхронных задач одну за другой с помощью promises называется promise chaining. Пример promise chaining для вычисления финального результата:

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
        return result * 3;
      })
      .then(function (result) {
        console.log(result); // 6
        return result * 4;
      });
    ```

 В обработчиках выше `result` передаётся по цепочке обработчиков `.then()` со следующим порядком работы:

 1. Изначальный promise resolve через 1 секунду
 2. Затем вызывается обработчик `.then`: логируется result (1) и возвращается promise со значением result * 2
 3. Значение передаётся в следующий обработчик `.then`: логируется result (2) и возвращается promise со значением result * 3
 4. Значение передаётся в последний обработчик `.then`: логируется result (6) и возвращается promise со значением result * 4

---

## Что такое Promise.all

- id: sudheerj-js-065
- tags: javascript, what-is-promise-all
- level: junior

`Promise.all()` — встроенный метод JavaScript для совместной обработки нескольких асинхронных операций. Он принимает итерируемый набор promises (обычно массив) и возвращает один promise, который разрешается только когда все входные promises успешно выполнены.

 Если хотя бы один promise отклонён, весь вызов `Promise.all()` отклоняется немедленно, и ошибка передаётся в блок `.catch()`. Результирующий массив содержит значения в том же порядке, что и входные promises, даже если они завершаются в разное время.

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

 Пример, когда один promise reject:

    ```javascript
    Promise.all([
      Promise.resolve("A"),
      Promise.reject(new Error("Request failed")),
      Promise.resolve("C"),
    ])
      .then((values) => console.log(values))
      .catch((error) => console.log(error.message)); // Request failed
    ```

 **Ключевые моменты:**

 1. Ожидает выполнения всех promises
 2. Отклоняется при первой ошибке любого promise
 3. Порядок вывода совпадает с порядком входных данных, а не с порядком завершения
 4. Значения, не являющиеся promise, автоматически считаются выполненными

 `Promise.all()` полезен, когда нужно запустить несколько независимых асинхронных задач параллельно и продолжить только после завершения всех — например, при запросе нескольких API endpoints.

---

## Отменяет ли Promise.all() другие promises?

- id: sudheerj-js-066
- tags: javascript, does-promise-all-cancel-the-other-promis
- level: junior

Нет. `Promise.all()` не отменяет другие promises. Он только ждёт завершения всех; если хотя бы один reject, вызов `Promise.all()` reject немедленно.

 Promise в JavaScript не имеет встроенного API отмены. После старта promise продолжает работу, если базовая async операция сама не поддерживает cancel. Например, `fetch()` поддерживает cancel через `AbortController`.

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
        controller.abort(); // Cancels the fetch requests still in progress
      });
    ```

 В примере выше, если `requestB` отклонён, `Promise.all()` отклоняется, но `requestA` и `requestC` не отменяются автоматически. Они продолжают работу, пока вы явно не прервёте их через базовый API или собственную логику.

 **Как отменить async работу:**

 1. Используйте API с поддержкой отмены, например `fetch()` с `AbortController`
 2. Для собственных promises можно добавить метод `cancel()` или флаг для внутренней остановки
 3. Если работа не поддерживает отмену, promise снаружи по-настоящему не отменить

 **Примечание:** `Promise.all()` отвечает за агрегацию, а не cancel. Он ждёт settle всех promises, но сам не останавливает другие async операции.

 

### Разница между `return` и `return await` в async-функциях

 В `async`-функции `return value` просто возвращает значение или promise. Если значение — отклонённый promise, отказ не перехватывается окружающим `try/catch`, пока вы не выполните `await`.

 `return await value` приостанавливает функцию до завершения promise, чтобы окружающий `try/catch` мог корректно обработать ошибки.

    ```javascript
    async function withoutAwait() {
      try {
        return Promise.reject(new Error("Something failed"));
      } catch (error) {
        console.log("This will not run");
        return "fallback";
      }
    }

    async function withAwait() {
      try {
        return await Promise.reject(new Error("Something failed"));
      } catch (error) {
        console.log("Caught inside the function:", error.message);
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

 Кратко:

 - `return promise` возвращает promise без ожидания
 - `return await promise` ждёт promise и позволяет окружающему `try/catch` перехватить ошибки

 `return await` особенно полезен, когда нужно выполнить очистку или обработать ошибку внутри той же async-функции перед выходом.

---

## Назначение метода race в promise

- id: sudheerj-js-067
- tags: javascript, what-is-the-purpose-of-the-race-method-i
- level: junior

Метод `Promise.race()` возвращает promise instance, который первым resolve или reject. Пример `race()`, где promise2 resolve первым:

    ```javascript
    var promise1 = new Promise(function (resolve, reject) {
      setTimeout(resolve, 500, "one");
    });
    var promise2 = new Promise(function (resolve, reject) {
      setTimeout(resolve, 100, "two");
    });

    Promise.race([promise1, promise2]).then(function (value) {
      console.log(value); // "two" // Both promises will resolve, but promise2 is faster
    });
    ```

---

## Что такое строгий режим в JavaScript

- id: sudheerj-js-068
- tags: javascript, what-is-a-strict-mode-in-javascript
- level: junior

Директива `"use strict"` в JavaScript включает более строгий режим парсинга и обработки ошибок для scripts или functions. Она помогает находить типичные баги, делает код безопаснее и подготавливает его к будущим версиям JavaScript.

 Strict Mode — возможность ECMAScript 5, позволяющая поместить программу или функцию в «строгий» контекст выполнения. Это предотвращает некоторые действия и выбрасывает больше исключений. Выражение `"use strict";` указывает браузеру выполнять JavaScript-код в строгом режиме. Это также включает переменные с блочной областью видимости.

---

## Зачем нужен строгий режим

- id: sudheerj-js-069
- tags: javascript, why-do-you-need-strict-mode
- level: junior

Строгий режим помогает писать «безопасный» JavaScript, превращая «плохой синтаксис» в реальные ошибки. Например, он предотвращает случайное создание глобальной переменной через выброс ошибки, а также выбрасывает ошибку при присваивании неизменяемому свойству, свойству только для чтения, несуществующему свойству, переменной или объекту.

---

## Как объявить строгий режим

- id: sudheerj-js-070
- tags: javascript, how-do-you-declare-strict-mode
- level: junior

Строгий режим объявляется добавлением `"use strict";` в начало скрипта или функции.
 Если объявить в начале скрипта, он имеет глобальную область видимости.

    ```javascript
    "use strict";
    x = 3.14; // This will cause an error because x is not declared
    ```

 а если объявить внутри функции, он имеет локальную область видимости

    ```javascript
    x = 3.14; // This will not cause an error.
    myFunction();

    function myFunction() {
      "use strict";
      y = 3.14; // This will cause an error
    }
    ```

---

## Назначение двойного отрицания (!!)

- id: sudheerj-js-071
- tags: javascript, what-is-the-purpose-of-double-exclamatio
- level: junior

Двойное отрицание (!!) гарантирует, что результат имеет тип boolean. Если значение было ложным (например, 0, null, undefined и т.д.), результат — false, иначе — true.
 Например, можно проверить версию IE так:

    ```javascript
    let isIE8 = false;
    isIE8 = !!navigator.userAgent.match(/MSIE 8.0/);
    console.log(isIE8); // returns true or false
    ```

 Без этого выражения возвращается оригинальное value.

    ```javascript
    console.log(navigator.userAgent.match(/MSIE 8.0/)); // returns either an Array or null
    ```

 **Примечание:** Выражение !! не operator, а два оператора ! последовательно.

---

## Назначение оператора delete

- id: sudheerj-js-072
- tags: javascript, what-is-the-purpose-of-the-delete-operat
- level: junior

Оператор delete удаляет свойство и его значение.

    ```javascript
    var user = { firstName: "John", lastName: "Doe", age: 20 };
    delete user.age;

    console.log(user); // {firstName: "John", lastName:"Doe"}
    ```

---

## Оператор typeof

- id: sudheerj-js-073
- tags: javascript, what-is-typeof-operator
- level: junior

Оператор typeof в JavaScript определяет тип переменной. Он возвращает тип переменной или выражения.

    ```javascript
    typeof "John Abraham"; // Returns "string"
    typeof (1 + 2); // Returns "number"
    typeof [1, 2, 3]; // Returns "object" because all arrays are also objects
    ```

---

## Свойство undefined

- id: sudheerj-js-074
- tags: javascript, what-is-undefined-property
- level: junior

Свойство undefined означает, что переменная не получила значение или была объявлена, но не инициализирована. Тип значения undefined — тоже undefined.

    ```javascript
    var user; // Value is undefined, type is undefined
    console.log(typeof user); //undefined
    ```

 Любую переменную можно «очистить», установив значение undefined.

    ```javascript
    user = undefined;
    ```

---

## Значение null

- id: sudheerj-js-075
- tags: javascript, what-is-null-value
- level: junior

Значение null представляет намеренное отсутствие значения объекта. Это одно из примитивных значений JavaScript. Тип значения null — object.
 Переменную можно очистить, установив значение null.

    ```javascript
    var user = null;
    console.log(typeof user); //object
    ```

---

## Разница между null и undefined

- id: sudheerj-js-076
- tags: javascript, what-is-the-difference-between-null-and-
- level: junior

Основные различия между null и undefined:

 | Null | Undefined |
 | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
 | Значение присваивания, указывающее, что переменная не ссылается на объект | Не значение присваивания: переменная объявлена, но значение ещё не присвоено |
 | Тип null — object | Тип undefined — undefined |
 | Примитивное значение, представляющее null, пустую или несуществующую ссылку | Примитивное значение, когда переменная не получила значение |
 | Указывает на отсутствие значения для переменной | Указывает на отсутствие самой переменной |
 | При примитивных операциях преобразуется в ноль (0) | При примитивных операциях преобразуется в NaN |

---

## Что такое eval

- id: sudheerj-js-077
- tags: javascript, what-is-eval
- level: junior

Функция `eval()` выполняет JavaScript-код, представленный как строка. Строка может быть выражением, переменной, оператором или последовательностью операторов.

    ```javascript
    console.log(eval("1 + 2")); //  3
    ```

---

## Разница между window и document

- id: sudheerj-js-078
- tags: javascript, what-is-the-difference-between-window-an
- level: junior

Основные различия между window и document:

 | Window | Document |
 | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
 | Корневой элемент любой веб-страницы | Прямой дочерний элемент объекта window. Также известен как Document Object Model (DOM) |
 | По умолчанию объект window доступен неявно на странице | Доступ через window.document или document |
 | Методы alert(), confirm() и properties document, location | Методы getElementById, getElementsByTagName, createElement и др. |

---

## Как получить доступ к history в JavaScript

- id: sudheerj-js-079
- tags: javascript, how-do-you-access-history-in-javascript
- level: junior

Объект `window.history` содержит историю браузера. Предыдущие и следующие URL в history можно загрузить методами back() и forward().

    ```javascript
    function goBack() {
      window.history.back();
    }
    function goForward() {
      window.history.forward();
    }
    ```

 **Примечание:** History можно получить без префикса window.

---

## Как определить, включён ли Caps Lock

- id: sudheerj-js-080
- tags: javascript, how-do-you-detect-caps-lock-key-turned-o
- level: junior

Метод `mouseEvent.getModifierState()` возвращает boolean: активирован ли указанный модификатор клавиши. Модификаторы CapsLock, ScrollLock и NumLock активируются при клике и деактивируются при повторном клике.

 Пример элемента input для определения CapsLock вкл./выкл.:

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

---

## Что такое isNaN

- id: sudheerj-js-081
- tags: javascript, what-is-isnan
- level: junior

Функция `isNaN()` определяет, является ли значение некорректным числом (Not-a-Number). Если значение равно NaN, возвращает true, иначе false.

    ```javascript
    isNaN("Hello"); //true
    isNaN("100"); //false
    ```

---

## Разница между undeclared и undefined variables

- id: sudheerj-js-082
- tags: javascript, what-are-the-differences-between-undecla
- level: junior

Основные различия между необъявленными (not defined) и undefined переменными:

 | undeclared | undefined |
 | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
 | Переменные не существуют в программе и не объявлены | Переменные объявлены в программе, но значение не присвоено |
 | Чтение необъявленной переменной вызывает ошибку выполнения | Чтение undefined переменной возвращает значение undefined |

    ```javascript
    var a;
    a; // yields undefined

    b; // Throws runtime error like "Uncaught ReferenceError: b is not defined"
    ```
 Это может сбивать с толку: сообщение `not defined` вместо `not declared` (Chrome)

---

## Что такое global variables

- id: sudheerj-js-083
- tags: javascript, what-are-global-variables
- level: junior

Глобальные переменные доступны во всём коде без ограничения области видимости. Ключевое слово `var` объявляет локальную переменную, но без него переменная становится глобальной

    ```javascript
    msg = "Hello"; // var is missing, it becomes global variable
    ```

---

## Проблемы global variables

- id: sudheerj-js-084
- tags: javascript, what-are-the-problems-with-global-variab
- level: junior

Проблема глобальных переменных — конфликт имён локальной и глобальной областей видимости. Такой код сложнее отлаживать и тестировать.

---

## Свойство NaN

- id: sudheerj-js-085
- tags: javascript, what-is-nan-property
- level: junior

Свойство NaN — глобальное свойство, представляющее значение «Not-a-Number». Оно указывает, что значение не является корректным числом. В программе NaN редко используется, но может быть возвращаемым значением в некоторых случаях

    ```javascript
    Math.sqrt(-1);
    parseInt("Hello");
    ```

---

## Назначение функции isFinite

- id: sudheerj-js-086
- tags: javascript, what-is-the-purpose-of-isfinite-function
- level: junior

Функция `isFinite()` определяет, является ли число конечным и корректным. Возвращает false для +infinity, -infinity или NaN, иначе true.

    ```javascript
    isFinite(Infinity); // false
    isFinite(NaN); // false
    isFinite(-Infinity); // false

    isFinite(100); // true
    ```

---

## Что такое поток событий (event flow)

- id: sudheerj-js-087
- tags: javascript, what-is-an-event-flow
- level: junior

Поток событий (event flow) — порядок обработки событий в браузере при взаимодействии пользователя с элементами веб-страницы: клик, ввод, наведение и т.д.

 При клике на вложенный элемент событие сначала проходит через родительские элементы до целевого элемента, начиная с глобального объекта window.

 В потоке событий JavaScript три фазы:

 1. Перехват события (сверху вниз): событие начинается от window/document и движется вниз по дереву DOM к целевому элементу
 2. Фаза цели: событие достигает целевого элемента — элемента, с которым взаимодействовали
 3. Всплытие события (снизу вверх): событие поднимается от целевого элемента к корню

---

## Что такое перехват события (event capturing)

- id: sudheerj-js-088
- tags: javascript, what-is-event-capturing
- level: junior

Перехват события — фаза распространения события, когда событие сначала перехватывается самым внешним предком и движется вниз по иерархии DOM до целевого (самого внутреннего) элемента.

 Для обработки событий в фазе перехвата третий аргумент `addEventListener` должен быть `true`.

     ```javascript
      <div>
        <button class="child">Hello</button>
      </div>

      <script>
        const parent = document.querySelector("div");
        const child = document.querySelector(".child");

        // Capturing phase: parent listener (runs first)
        parent.addEventListener("click", function () {
          console.log("Parent (capturing)");
        }, true); // `true` enables capturing

        // Bubbling phase: child listener (runs after)
        child.addEventListener("click", function () {
          console.log("Child (bubbling)");
        });
      </script>
      // Parent (capturing)
      // Child (bubbling)
     ```

---

## Что такое всплытие события (event bubbling)

- id: sudheerj-js-089
- tags: javascript, what-is-event-bubbling
- level: junior

Всплытие события — тип распространения события, когда событие сначала срабатывает на самом внутреннем целевом элементе (с которым взаимодействовали), затем поднимается через предков в иерархии DOM до самых внешних элементов, например document или window.

 По умолчанию обработчики событий в JavaScript срабатывают в фазе всплытия, если не указано иное.

    ```javascript
    <div>
      <button class="child">Hello</button>
    </div>

    <script>
      const parent = document.querySelector("div");
      const child = document.querySelector(".child");

      // Bubbling phase (default)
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

 Здесь событие сначала срабатывает на дочерней кнопке, затем поднимается и вызывает обработчик родительского div.

---

## Как отправить form через JavaScript

- id: sudheerj-js-090
- tags: javascript, how-do-you-submit-a-form-using-javascrip
- level: junior

Форму можно отправить через `document.forms[0].submit()`. Данные всех полей ввода формы отправляются через обработчик события onsubmit

    ```javascript
    function submit() {
      document.forms[0].submit();
    }
    ```

---

## Как узнать данные об операционной системе

- id: sudheerj-js-091
- tags: javascript, how-do-you-find-operating-system-details
- level: junior

Объект `window.navigator` содержит информацию об ОС браузера посетителя. Некоторые свойства ОС доступны через свойство platform:

    ```javascript
    console.log(navigator.platform);
    ```

---

## Разница между событиями document load и DOMContentLoaded

- id: sudheerj-js-092
- tags: javascript, what-is-the-difference-between-document-
- level: junior

Событие `DOMContentLoaded` срабатывает, когда исходный HTML-документ полностью загружен и распарсен, без ожидания ресурсов (таблицы стилей, изображения, подфреймы). Событие load срабатывает, когда загружена вся страница, включая все зависимые ресурсы (таблицы стилей, изображения).

---

## Разница между native, host и user objects

- id: sudheerj-js-093
- tags: javascript, what-is-the-difference-between-native-ho
- level: junior

`Native objects` — объекты языка JavaScript из спецификации ECMAScript. Например, String, Math, RegExp, Object, Function и другие основные объекты из спецификации ECMAScript.
 `Host objects` — объекты, предоставляемые браузером или средой выполнения (Node).

 Например, window, XmlHttpRequest, DOM nodes считаются host objects.
 `User objects` — объекты, определённые в JavaScript-коде. Например, пользовательские объекты для информации профиля.

---

## Инструменты и техники для отладки JavaScript-кода

- id: sudheerj-js-094
- tags: javascript, what-are-the-tools-or-techniques-used-fo
- level: junior

Для debug JavaScript можно использовать:

 1. Chrome Devtools
 2. оператор debugger
 3. классический console.log

---

## Плюсы и минусы promises по сравнению с callbacks

- id: sudheerj-js-095
- tags: javascript, what-are-the-pros-and-cons-of-promises-o
- level: junior

Плюсы и минусы promises по сравнению с callbacks:

 **Плюсы:**

 1. Избегает callback hell, который трудно читать
 2. Просто писать последовательный асинхронный код с `.then()`
 3. Просто писать параллельный асинхронный код с `Promise.all()`
 4. Решает типичные проблемы callbacks (вызов callback слишком поздно, слишком рано, много раз, проглатывание ошибок/исключений)

 **Минусы:**

 5. Код становится немного сложнее
 6. Нужен полифилл, если ES6 не поддерживается

---

## Разница между атрибутом и свойством

- id: sudheerj-js-096
- tags: javascript, what-is-the-difference-between-an-attrib
- level: junior

Атрибуты определяются в HTML-разметке, свойства — в DOM. Например, HTML-элемент ниже имеет 2 атрибута: `type` и `value`:

    ```javascript
    <input type="text" value="Name:">
    ```

 Значение атрибута можно получить так, например после ввода «Good morning» в поле ввода:

    ```javascript
    const input = document.querySelector("input");
    console.log(input.getAttribute("value")); // Good morning
    console.log(input.value); // Good morning
    ```

 После изменения значения текстового поля на «Good evening»:

    ```javascript
    console.log(input.getAttribute("value")); // Good evening
    console.log(input.value); // Good evening
    ```

---

## Что такое same-origin policy

- id: sudheerj-js-097
- tags: javascript, what-is-same-origin-policy
- level: junior

Политика same-origin — политика, которая не позволяет JavaScript делать запросы через границы доменов. Origin — комбинация схемы URI, имени хоста и номера порта. При включении этой политики malicious script на одной page не получит доступ к sensitive data на другой web page через Document Object Model (DOM).

---

## Назначение void 0

- id: sudheerj-js-098
- tags: javascript, what-is-the-purpose-of-void-0
- level: junior

`Void(0)` предотвращает обновление страницы. Это устраняет нежелательный побочный эффект, так как возвращает примитивное значение undefined. Часто используется в HTML-документах с `href="JavaScript:Void(0);"` внутри элемента `<a>`: при клике браузер загружает новую страницу или обновляет текущую, но это поведение блокируется этим выражением.
 Например, ссылка ниже показывает сообщение без перезагрузки страницы

    ```javascript
    <a href="JavaScript:void(0);" onclick="alert('Well done!')">
      Click Me!
    </a>
    ```

---

## JavaScript — компилируемый или интерпретируемый язык?

- id: sudheerj-js-099
- tags: javascript, is-javascript-a-compiled-or-interpreted-
- level: junior

JavaScript — интерпретируемый язык, а не компилируемый. Интерпретатор в браузере читает JavaScript-код, интерпретирует каждую строку и выполняет её. Современные браузеры используют Just-In-Time (JIT) compilation: JavaScript компилируется в executable bytecode непосредственно перед выполнением.

---

## JavaScript — язык с учётом регистра?

- id: sudheerj-js-100
- tags: javascript, is-javascript-a-case-sensitive-language
- level: junior

Да, JavaScript — язык с учётом регистра. Ключевые слова, переменные, имена функций и объектов и любые идентификаторы должны всегда писаться с единообразным регистром.

---

## Есть ли связь между Java и JavaScript?

- id: sudheerj-js-101
- tags: javascript, is-there-any-relation-between-java-and-j
- level: middle

Нет, это совершенно разные языки программирования, не связанные друг с другом. Но оба — объектно-ориентированные языки, и как многие другие языки, имеют схожий синтаксис для базовых возможностей (if, else, for, switch, break, continue и т.д.).

---

## Что такое events

- id: sudheerj-js-102
- tags: javascript, what-are-events
- level: junior

События — действия, которые происходят с HTML-элементами. Когда JavaScript используется в HTML-страницах, он может реагировать на эти события. Примеры HTML-событий:

 1. Веб-страница завершила загрузку
 2. Поле ввода было изменено
 3. Кнопка была нажата

 Поведение события click для элемента button:
      ```javascript
      <!doctype html>
      <html>
       <head>
         <script>
           function greeting() {
             alert('Hello! Good morning');
           }
         </script>
       </head>
       <body>
         <button type="button" onclick="greeting()">Click me</button>
       </body>
      </html>
      ```

---

## Кто создал JavaScript

- id: sudheerj-js-103
- tags: javascript, who-created-javascript
- level: junior

JavaScript создан Бренданом Айком в 1995 году в Netscape Communications. Первоначально разрабатывался под именем `Mocha`, позже язык официально назывался `LiveScript` в бета-релизах Netscape.

---

## Назначение метода preventDefault

- id: sudheerj-js-104
- tags: javascript, what-is-the-use-of-preventdefault-method
- level: junior

Метод `preventDefault()` отменяет событие, если оно отменяемое — стандартное действие или поведение события не выполнится. Например, предотвращение отправки формы при клике на кнопку submit и предотвращение открытия URL страницы при клике на гиперссылку — типичные случаи.

      ```javascript
      document
        .getElementById("link")
        .addEventListener("click", function (event) {
          event.preventDefault();
        });
      ```

 **Примечание:** Не все events cancelable.

---

## Назначение метода stopPropagation

- id: sudheerj-js-105
- tags: javascript, what-is-the-use-of-stoppropagation-metho
- level: junior

Метод `stopPropagation` останавливает всплытие события по цепочке событий. Например, вложенные div ниже с `stopPropagation` предотвращают стандартное распространение события при клике на вложенный div (Div1)

      ```javascript
      <p>Click DIV1 Element</p>
      <div onclick="secondFunc()">DIV 2
        <div onclick="firstFunc(event)">DIV 1</div>
      </div>

      <script>
      function firstFunc(event) {
        alert("DIV 1");
        event.stopPropagation();
      }

      function secondFunc() {
        alert("DIV 2");
      }
      </script>
      ```

---

## Шаги при использовании return false

- id: sudheerj-js-106
- tags: javascript, what-are-the-steps-involved-in-return-fa
- level: junior

`return false` в обработчиках событий выполняет следующие шаги:

 1. Останавливает стандартное действие или поведение браузера
 2. Предотвращает распространение события в DOM
 3. Останавливает выполнение callback и немедленно возвращает управление

---

## Что такое BOM

- id: sudheerj-js-107
- tags: javascript, what-is-bom
- level: junior

Browser Object Model (BOM) позволяет JavaScript «общаться» с браузером. Состоит из объектов navigator, history, screen, location и document — дочерних элементов объекта window. BOM не стандартизирован и может отличаться в разных браузерах.

 ![Screenshot](images/bom.png)

---

## Назначение setTimeout

- id: sudheerj-js-108
- tags: javascript, what-is-the-use-of-settimeout
- level: junior

Метод `setTimeout()` вызывает функцию или выполняет выражение через указанное число миллисекунд. Например, лог сообщения через 2 секунды с `setTimeout`:

      ```javascript
      setTimeout(function () {
        console.log("Good morning");
      }, 2000);
      ```

---

## Назначение setInterval

- id: sudheerj-js-109
- tags: javascript, what-is-the-use-of-setinterval
- level: junior

Метод `setInterval()` вызывает функцию или выполняет выражение через заданные интервалы (в миллисекундах). Например, лог сообщения каждые 2 секунды с `setInterval`:

      ```javascript
      setInterval(function () {
        console.log("Good morning");
      }, 2000);
      ```

---

## Почему JavaScript считается single-threaded

- id: sudheerj-js-110
- tags: javascript, why-is-javascript-treated-as-single-thre
- level: middle

JavaScript — однопоточный язык. Спецификация языка не позволяет писать код так, чтобы интерпретатор выполнял части параллельно в нескольких потоках или процессах. Языки Java, Go, C++ поддерживают multi-threaded и multi-process programs.

---

## Что такое делегирование событий (event delegation)

- id: sudheerj-js-111
- tags: javascript, what-is-an-event-delegation
- level: junior

Делегирование событий — техника, когда **один обработчик событий** привязывается к родительскому элементу вместо обработчиков на каждый дочерний элемент. Работает, потому что события всплывают от целевого элемента к родителям.

 Например, для отслеживания изменений полей внутри form можно использовать event delegation:

      ```javascript
      var form = document.querySelector("#registration-form");

      // Listen for changes to fields inside the form
      form.addEventListener(
        "input",
        function (event) {
          // Log the field that was changed
          console.log(event.target);
        },
        false
      );
      ```

---

## Что такое ECMAScript

- id: sudheerj-js-112
- tags: javascript, what-is-ecmascript
- level: junior

ECMAScript — язык сценариев, на основе которого построен JavaScript. ECMAScript стандартизирован организацией ECMA International в спецификациях ECMA-262 и ECMA-402. Первое издание ECMAScript выпущено в 1997 году.

---

## Что такое JSON

- id: sudheerj-js-113
- tags: javascript, what-is-json
- level: junior

JSON (JavaScript Object Notation) — лёгкий формат для обмена данными. Основан на подмножестве JavaScript в том, как объекты строятся в JavaScript.

---

## Правила синтаксиса JSON

- id: sudheerj-js-114
- tags: javascript, what-are-the-syntax-rules-of-json
- level: junior

Правила синтаксиса JSON:

 1. Данные в парах name/value
 2. Данные разделены запятыми
 3. Фигурные скобки содержат объекты
 4. Квадратные скобки содержат массивы

---

## Назначение JSON.stringify

- id: sudheerj-js-115
- tags: javascript, what-is-the-purpose-json-stringify
- level: junior

При отправке данных на веб-сервер они должны быть в строковом формате. JSON-объект можно преобразовать в строку методом `stringify()`.

      ```javascript
      var userJSON = { name: "John", age: 31 };
      var userString = JSON.stringify(userJSON);
      console.log(userString); //"{"name":"John","age":31}"
      ```

---

## Как разобрать JSON-строку

- id: sudheerj-js-116
- tags: javascript, how-do-you-parse-json-string
- level: junior

При получении данных с веб-сервера они всегда в строковом формате. Строковое значение можно преобразовать в объект JavaScript методом `parse()`.

      ```javascript
      var userString = '{"name":"John","age":31}';
      var userJSON = JSON.parse(userString);
      console.log(userJSON); // {name: "John", age: 31}
      ```

---

## Зачем нужен JSON

- id: sudheerj-js-117
- tags: javascript, why-do-you-need-json
- level: junior

При обмене данными между браузером и сервером данные могут быть только текстом. Поскольку JSON — только текст, его легко отправлять и получать с сервера и использовать как формат данных в любом языке программирования.

---

## Что такое PWAs

- id: sudheerj-js-118
- tags: javascript, what-are-pwas
- level: senior

Progressive web applications (PWAs) — тип мобильного приложения через веб, построенный на HTML, CSS и JavaScript. PWAs развёртываются на серверах, доступны по URL и индексируются поисковыми системами.

---

## Назначение метода clearTimeout

- id: sudheerj-js-119
- tags: javascript, what-is-the-purpose-of-cleartimeout-meth
- level: junior

Функция `clearTimeout()` в JavaScript очищает таймаут, установленный ранее функцией `setTimeout()`. Возвращаемое значение `setTimeout()` сохраняется в переменной и передаётся в `clearTimeout()` для очистки таймера.

 Например, `setTimeout` ниже показывает сообщение через 3 секунды. Этот timeout можно очистить методом `clearTimeout()`.

      ```javascript
      <script>
           var msg;
           function greeting() {
              alert('Good morning');
           }
           function start() {
             msg =setTimeout(greeting, 3000);

           }

           function stop() {
               clearTimeout(msg);
           }
      </script>
      ```

---

## Назначение метода clearInterval

- id: sudheerj-js-120
- tags: javascript, what-is-the-purpose-of-clearinterval-met
- level: junior

Функция `clearInterval()` в JavaScript очищает интервал, установленный функцией `setInterval()`. Возвращаемое значение `setInterval()` сохраняется в переменной и передаётся в `clearInterval()` для очистки интервала.

 Например, `setInterval` ниже показывает сообщение каждые 3 секунды. Этот interval можно очистить методом `clearInterval()`.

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

---

## Как перенаправить на новую страницу в JavaScript

- id: sudheerj-js-121
- tags: javascript, how-do-you-redirect-new-page-in-javascri
- level: middle

В vanilla JavaScript перенаправление на новую страницу через свойство `location` объекта window. Синтаксис:

      ```javascript
      function redirect() {
        window.location.href = "newPage.html";
      }
      ```

---

## Как проверить, содержит ли строка подстроку

- id: sudheerj-js-122
- tags: javascript, how-do-you-check-whether-a-string-contai
- level: middle

Три способа проверить, содержит ли строка подстроку:

 1. **С помощью includes:** ES6 предоставил `String.prototype.includes` для проверки подстроки в строке

      ```javascript
      var mainString = "hello",
        subString = "hell";
      mainString.includes(subString);
      ```

 2. **С помощью indexOf:** В ES5 или старом окружении можно использовать `String.prototype.indexOf`, который возвращает индекс подстроки. Если индекс не равен -1, подстрока существует в основной строке.

      ```javascript
      var mainString = "hello",
        subString = "hell";
      mainString.indexOf(subString) !== -1;
      ```

 3. **С помощью RegEx:** Продвинутый вариант — метод `test()` регулярного выражения (`RegExp.test`), позволяющий тестировать по регулярным выражениям

      ```javascript
      var mainString = "hello",
        regex = /hell/;
      regex.test(mainString);
      ```

---

## Как проверить email в JavaScript

- id: sudheerj-js-123
- tags: javascript, how-do-you-validate-an-email-in-javascri
- level: middle

Email в JavaScript можно проверить через регулярные выражения. Рекомендуется выполнять проверки на стороне сервера, а не на стороне клиента, так как JavaScript на стороне клиента можно отключить.

      ```javascript
      function validateEmail(email) {
        var re =
          /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
      }
      ```

 

 Вышеуказанное регулярное выражение принимает символы Unicode.

---

## Как получить текущий URL в JavaScript

- id: sudheerj-js-124
- tags: javascript, how-do-you-get-the-current-url-with-java
- level: middle

Выражение `window.location.href` возвращает текущий путь URL; то же выражение можно использовать для обновления URL. `document.URL` доступен только для чтения, но в Firefox есть проблемы.

      ```javascript
      console.log("location.href", window.location.href); // Returns full URL
      ```

---

## Свойства URL объекта location

- id: sudheerj-js-125
- tags: javascript, what-are-the-various-url-properties-of-l
- level: junior

Свойства объекта `Location` для доступа к компонентам URL страницы:

 1. href — полный URL
 2. protocol — protocol URL
 3. host — hostname и port URL
 4. hostname — hostname URL
 5. port — номер порта в URL
 6. pathname — path name URL
 7. search — query portion URL
 8. hash — anchor portion URL

---

## Как получить значения query string в JavaScript

- id: sudheerj-js-126
- tags: javascript, how-do-you-get-query-string-values-in-ja
- level: middle

Значения query string в JavaScript можно получить через `URLSearchParams`. Пример получения кода клиента из query string URL:

      ```javascript
      const urlParams = new URLSearchParams(window.location.search);
      const clientCode = urlParams.get("clientCode");
      ```

---

## Как проверить, существует ли ключ в объекте

- id: sudheerj-js-127
- tags: javascript, how-do-you-check-if-a-key-exists-in-an-o
- level: middle

Существование ключа в объекте можно проверить тремя способами:

 1. **С помощью оператора in:** оператор `in` проверяет, существует ли ключ в объекте

         ```javascript
         "key" in obj;
         ```

 Чтобы проверить, что ключ не существует, используйте скобки:

         ```javascript
         !("key" in obj);
         ```

 2. **С помощью hasOwnProperty:** `hasOwnProperty` проверяет свойства экземпляра объекта (не унаследованные свойства)

         ```javascript
         obj.hasOwnProperty("key"); // true
         ```

 3. **Сравнение с undefined:** При доступе к несуществующему свойству объекта результат — undefined. Сравните свойства с undefined для определения существования свойства.

         ```javascript
         const user = {
           name: "John",
         };

         console.log(user.name !== undefined); // true
         console.log(user.nickName !== undefined); // false
         ```

---

## Как перебрать или перечислить объект JavaScript

- id: sudheerj-js-128
- tags: javascript, how-do-you-loop-through-or-enumerate-jav
- level: middle

Для перебора объекта JavaScript можно использовать цикл `for-in`. Также можно убедиться, что ключ — фактическое свойство объекта, а не из прототипа, через `hasOwnProperty`.

      ```javascript
      var object = {
        k1: "value1",
        k2: "value2",
        k3: "value3",
      };

      for (var key in object) {
        if (object.hasOwnProperty(key)) {
          console.log(key + " -> " + object[key]); // k1 -> value1 ...
        }
      }
      ```

---

## Как проверить пустой объект

- id: sudheerj-js-129
- tags: javascript, how-do-you-test-for-an-empty-object
- level: middle

Разные решения в зависимости от версии ECMAScript:

 1. **С Object.entries (ECMA 7+):** длина `Object.entries` вместе с проверкой типа конструктора.

      ```javascript
      Object.entries(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well
      ```

 2. **С Object.keys (ECMA 5+):** длина `Object.keys` вместе с проверкой типа конструктора.

      ```javascript
      Object.keys(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well
      ```

 3. **С for-in и hasOwnProperty (до ECMA 5):** цикл for-in вместе с hasOwnProperty.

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

---

## Что такое объект arguments

- id: sudheerj-js-130
- tags: javascript, what-is-an-arguments-object
- level: junior

Объект arguments — объект, похожий на массив, внутри функций, содержащий значения аргументов, переданных в функцию. Пример использования объекта arguments в функции sum:

      ```javascript
      function sum() {
        var total = 0;
        for (var i = 0, len = arguments.length; i < len; ++i) {
          total += arguments[i];
        }
        return total;
      }

      sum(1, 2, 3); // returns 6
      ```

 **Примечание:** К объекту arguments не применимы методы массива. Но можно преобразовать в обычный массив:

      ```javascript
      var argsArray = Array.prototype.slice.call(arguments);
      ```

---

## Как сделать первую букву строки заглавной

- id: sudheerj-js-131
- tags: javascript, how-do-you-make-first-letter-of-the-stri
- level: middle

Можно создать функцию с цепочкой строковых методов `charAt`, `toUpperCase` и `slice` для строки с заглавной первой буквой.

      ```javascript
      function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
      }
      ```

---

## Плюсы и минусы циклов for

- id: sudheerj-js-132
- tags: javascript, what-are-the-pros-and-cons-of-for-loops
- level: junior

Цикл for — распространённый синтаксис итерации в JavaScript. Плюсы и минусы:

 #### Плюсы

 1. Работает в любом окружении
 2. Можно использовать break и continue

 #### Минусы

 3. Слишком многословен
 4. Императивный стиль
 5. Возможны ошибки «на единицу»

---

## Как отобразить текущую дату в JavaScript

- id: sudheerj-js-133
- tags: javascript, how-do-you-display-the-current-date-in-j
- level: middle

`new Date()` создаёт объект Date с текущей датой и временем. Например, отображение текущей даты в формате mm/dd/yyyy:

      ```javascript
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, "0");
      var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
      var yyyy = today.getFullYear();

      today = mm + "/" + dd + "/" + yyyy;
      document.write(today);
      ```

---

## Как сравнить два объекта Date

- id: sudheerj-js-134
- tags: javascript, how-do-you-compare-two-date-objects
- level: middle

Для сравнения значений unix timestamp нужен метод `date.getTime()`

      ```javascript
      var d1 = new Date();
      var d2 = new Date(d1);
      console.log(d1.getTime() === d2.getTime()); //True
      console.log(d1 === d2); // False
      ```

---

## Как проверить, начинается ли строка с другой строки

- id: sudheerj-js-135
- tags: javascript, how-do-you-check-if-a-string-starts-with
- level: middle

ECMAScript 6 предоставил `String.prototype.startsWith()` для проверки, начинается ли строка с другой строки. Но поддержка во всех браузерах ещё не полная. Пример:

      ```javascript
      "Good morning".startsWith("Good"); // true
      "Good morning".startsWith("morning"); // false
      ```

---

## Как обрезать строку в JavaScript

- id: sudheerj-js-136
- tags: javascript, how-do-you-trim-a-string-in-javascript
- level: middle

JavaScript предоставил метод trim для строковых типов, удаляющий пробельные символы в начале и конце строки.

      ```javascript
      "  Hello World   ".trim(); //Hello World
      ```

 Если браузер (<IE9) не поддерживает этот метод, можно использовать полифилл ниже.

      ```javascript
      if (!String.prototype.trim) {
        (function () {
          // Make sure we trim BOM and NBSP
          var rtrim = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;
          String.prototype.trim = function () {
            return this.replace(rtrim, "");
          };
        })();
      }
      ```

---

## Как добавить пару ключ-значение в JavaScript

- id: sudheerj-js-137
- tags: javascript, how-do-you-add-a-key-value-pair-in-javas
- level: middle

Два способа добавить новые свойства в объект.

 Простой объект для объяснения:

      ```javascript
      var object = {
        key1: value1,
        key2: value2,
      };
      ```

 1. **С точечной нотацией:** Полезно, когда имя свойства известно

      ```javascript
      object.key3 = "value3";
      ```

 2. **С квадратными скобками:** Полезно, когда имя свойства определяется динамически или ключ не является валидным идентификатором JS, например «user-name»

      ```javascript
      obj["key3"] = "value3";
      ```

---

## Представляет ли нотация !-- специальный operator?

- id: sudheerj-js-138
- tags: javascript, is-the-notation-represents-a-special-ope
- level: middle

Нет, это не специальный оператор. Это комбинация двух стандартных операторов последовательно:

 1. Логическое отрицание (!)
 2. Prefix decrement (--)

 Сначала значение уменьшается на один, затем проверяется, равно ли нулю, для определения истинного/ложного значения.

---

## Как задать значения по умолчанию для переменных

- id: sudheerj-js-139
- tags: javascript, how-do-you-assign-default-values-to-vari
- level: middle

Значение по умолчанию можно задать через логический оператор ИЛИ `||` в выражении присваивания. Синтаксис:

      ```javascript
      var a = b || c;
      ```

 По этому выражению переменная `a` получит значение `c` только если `b` ложно (null, false, undefined, 0, пустая строка или NaN), иначе `a` получит значение `b`.

---

## Как определить многострочные строки

- id: sudheerj-js-140
- tags: javascript, how-do-you-define-multiline-strings
- level: middle

Многострочные строковые литералы можно определить символом `\n` с символом переноса строки (`\`).

      ```javascript
      var str = "This is a \n very lengthy \n sentence!";
      console.log(str);
      ```

 Но если после `\n` есть пробел, возможны несоответствия indentation.

---

## Что такое app shell model

- id: sudheerj-js-141
- tags: javascript, what-is-an-app-shell-model
- level: junior

Архитектура application shell (app shell) — способ построить Progressive Web App, которая надёжно и мгновенно загружается на экран пользователя, как нативные приложения. Полезно для быстрого отображения начального HTML без сети.
---

## Можно ли определять properties для functions?

- id: sudheerj-js-142
- tags: javascript, can-we-define-properties-for-functions
- level: middle

Да, свойства для функций можно определять, потому что функции — тоже объекты.

      ```javascript
      fn = function (x) {
        //Function code goes here
      };

      fn.name = "John";

      fn.profile = function (y) {
        //Profile code goes here
      };
      ```

---

## Как узнать число параметров, ожидаемых функцией

- id: sudheerj-js-143
- tags: javascript, what-is-the-way-to-find-the-number-of-pa
- level: junior

Синтаксис `function.length` возвращает число параметров, ожидаемых функцией. Пример для функции `sum`:

      ```javascript
      function sum(num1, num2, num3, num4) {
        return num1 + num2 + num3 + num4;
      }
      sum.length; // 4 is the number of parameters expected.
      ```

---

## Что такое полифилл

- id: sudheerj-js-144
- tags: javascript, what-is-a-polyfill
- level: senior

Полифилл — фрагмент JS-кода, предоставляющий современную функциональность в старых браузерах без нативной поддержки. Например, полифилл плагина Silverlight имитирует элемент HTML Canvas в Microsoft Internet Explorer 7.

 Две основные polyfill libraries:

 1. **Core.js:** модульная JavaScript library для cutting-edge ECMAScript features
 2. **Polyfill.io:** polyfills по потребностям браузера

---

## Что такое операторы break и continue

- id: sudheerj-js-145
- tags: javascript, what-are-break-and-continue-statements
- level: junior

Оператор `break` «выходит» из цикла: прерывает цикл и продолжает код после цикла.

      ```javascript
      for (i = 0; i < 10; i++) {
        if (i === 5) {
          break;
        }
        text += "Number: " + i + "<br>";
      }
      ```

 Оператор `continue` «перепрыгивает» одну итерацию цикла: прерывает одну итерацию при заданном условии и продолжает следующую.

      ```javascript
      for (i = 0; i < 10; i++) {
        if (i === 5) {
          continue;
        }
        text += "Number: " + i + "<br>";
      }
      ```

---

## Что такое метки JS

- id: sudheerj-js-146
- tags: javascript, what-are-js-labels
- level: junior

Оператор `label` позволяет именовать циклы и блоки в JavaScript. Эти метки можно использовать для обратной ссылки на код. Например, код с метками ниже не печатает числа, когда они совпадают:

      ```javascript
      var i, j;

      loop1: for (i = 0; i < 3; i++) {
        loop2: for (j = 0; j < 3; j++) {
          if (i === j) {
            continue loop1;
          }
          console.log("i = " + i + ", j = " + j);
        }
      }

      // Output is:
      //   "i = 1, j = 0"
      //   "i = 2, j = 0"
      //   "i = 2, j = 1"
      ```

---

## Преимущества размещения объявлений в начале

- id: sudheerj-js-147
- tags: javascript, what-are-the-benefits-of-keeping-declara
- level: junior

Рекомендуется держать все объявления в начале каждого скрипта или функции. Преимущества:

 1. Более чистый код
 2. Одно место для поиска локальных переменных
 3. Легче избежать нежелательных глобальных переменных
 4. Меньше вероятность нежелательных повторных объявлений

---

## Преимущества инициализации переменных

- id: sudheerj-js-148
- tags: javascript, what-are-the-benefits-of-initializing-va
- level: junior

Рекомендуется инициализировать variables по следующим причинам:

 1. Более чистый код
 2. Одно место для инициализации переменных
 3. Избежание значений undefined в коде

---

## Рекомендации по созданию нового объекта

- id: sudheerj-js-149
- tags: javascript, what-are-the-recommendations-to-create-n
- level: junior

Рекомендуется не создавать новые объекты через `new Object()`. Вместо этого инициализируйте значения по типу:

 1. `{}` вместо `new Object()`
 2. `""` вместо `new String()`
 3. `0` вместо `new Number()`
 4. `false` вместо `new Boolean()`
 5. `[]` вместо `new Array()`
 6. `/()/` вместо `new RegExp()`
 7. `function (){}` вместо `new Function()`

 Примеры:

      ```javascript
      var v1 = {};
      var v2 = "";
      var v3 = 0;
      var v4 = false;
      var v5 = [];
      var v6 = /()/;
      var v7 = function () {};
      ```

---

## Как определить JSON-массивы

- id: sudheerj-js-150
- tags: javascript, how-do-you-define-json-arrays
- level: junior

JSON-массивы записываются в квадратных скобках и содержат объекты JavaScript. Например, JSON-массив users:

      ```javascript
      "users":[
        {"firstName":"John", "lastName":"Abrahm"},
        {"firstName":"Anna", "lastName":"Smith"},
        {"firstName":"Shane", "lastName":"Warn"}
      ]
      ```

---

## Как генерировать случайные целые числа

- id: sudheerj-js-151
- tags: javascript, how-do-you-generate-random-integers
- level: junior

Вы можете использовать `Math.random()` вместе с `Math.floor()` для получения случайных целых чисел. Например, если нужно генерировать случайные целые числа от 1 до 10, множитель должен быть 10,

      ```javascript
      Math.floor(Math.random() * 10) + 1; // returns a random integer from 1 to 10
      Math.floor(Math.random() * 100) + 1; // returns a random integer from 1 to 100
      ```

 **Примечание:** `Math.random()` возвращает случайное число от 0 (включительно) до 1 (не включая 1)

---

## Можете ли вы написать функцию случайных целых чисел для вывода чисел в заданном диапазоне

- id: sudheerj-js-152
- tags: javascript, can-you-write-a-random-integers-function
- level: junior

Да, можно создать корректную функцию, которая возвращает случайное число между min и max (включая оба значения)

      ```javascript
      function randomInteger(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
      randomInteger(1, 100); // returns a random integer from 1 to 100
      randomInteger(1, 1000); // returns a random integer from 1 to 1000
      ```

---

## Что такое tree shaking

- id: sudheerj-js-153
- tags: javascript, what-is-tree-shaking
- level: senior

Tree shaking — форма удаления мёртвого кода (dead code elimination). Неиспользуемые модули не включаются в bundle при сборке; для этого используется статическая структура модульного синтаксиса ES2015 (import и export). Первоначально технику популяризировал bundler `rollup` для ES2015-модулей; сегодня практически все bundler'ы применяют её.

---

## Зачем нужен tree shaking

- id: sudheerj-js-154
- tags: javascript, what-is-the-need-of-tree-shaking
- level: senior

Tree shaking может значительно уменьшить размер кода в приложении: чем меньше кода передаётся по сети, тем выше производительность. Например, простое «Hello World» приложение на SPA-фреймворке может занимать несколько МБ, а с tree shaking размер сокращается до нескольких сотен КБ. Tree shaking реализован в bundler'ах Rollup и Webpack.

---

## Рекомендуется ли использовать eval

- id: sudheerj-js-155
- tags: javascript, is-it-recommended-to-use-eval
- level: junior

Нет: `eval` позволяет выполнять произвольный код, что создаёт проблемы безопасности. Функция `eval()` выполняет текст как код. В большинстве случаев её использование не нужно.

---

## Что такое регулярное выражение

- id: sudheerj-js-156
- tags: javascript, what-is-a-regular-expression
- level: junior

Регулярное выражение — последовательность символов, образующая шаблон поиска. Этот шаблон используется для поиска данных в тексте и для операций поиска и замены. Формат синтаксиса:

      ```javascript
      /pattern/modifiers;
      ```

 Например, регулярное выражение для поиска username без учёта регистра:

      ```javascript
      /John/i;
      ```

---

## Какие строковые методы принимают регулярные выражения

- id: sudheerj-js-157
- tags: javascript, what-are-the-string-methods-that-accept-
- level: junior

Шесть строковых методов: `search()`, `replace()`, `replaceAll()`, `match()`, `matchAll()` и `split()`.

 Метод `search()` ищет совпадение с выражением и возвращает позицию совпадения.

      ```javascript
      var msg = "Hello John";
      var n = msg.search(/John/i); // 6
      ```

 Методы `replace()` и `replaceAll()` возвращают изменённую строку, в которой шаблон заменён.

      ```javascript
      var msg = "ball bat";
      var n1 = msg.replace(/b/i, "c"); // call bat
      var n2 = msg.replaceAll(/b/i, "c"); // call cat
      ```

 Методы `match()` и `matchAll()` возвращают совпадения при сопоставлении строки с регулярным выражением.

      ```javascript
      var msg = "Hello John";
      var n1 = msg.match(/[A-Z]/g); // ["H", "J"]
      var n2 = msg.matchAll(/[A-Z]/g); // this returns an iterator
      ```

 Метод `split()` разбивает строку на массив подстрок и возвращает новый массив.

      ```javascript
      var msg = "Hello John";
      var n = msg.split(/\s/); // ["Hello", "John"]
      ```

---

## Что такое модификаторы в регулярных выражениях

- id: sudheerj-js-158
- tags: javascript, what-are-modifiers-in-regular-expression
- level: junior

Модификаторы позволяют выполнять поиск без учёта регистра и глобальный поиск. Основные модификаторы:

 | Модификатор | Описание |
 | ----------- | ------------------------------------------------------- |
 | i | Поиск без учёта регистра |
 | g | Глобальный поиск (не останавливается на первом совпадении) |
 | m | Многострочный поиск |

 Пример с глобальным модификатором:

      ```javascript
      var text = "Learn JS one by one";
      var pattern = /one/g;
      var result = text.match(pattern); // one,one
      ```

---

## Что такое паттерны регулярных выражений

- id: sudheerj-js-159
- tags: javascript, what-are-regular-expression-patterns
- level: junior

Регулярные выражения предоставляют набор паттернов для сопоставления символов. Их можно разделить на три типа:

 1. **Скобки:** используются для поиска диапазона символов.
 Например:
 1. [abc]: любой символ из скобок (a, b, c)
 2. [0-9]: любая цифра из диапазона
 3. (a|b): любая альтернатива, разделённая |
 2. **Метасимволы:** символы со специальным смыслом.
 Например:
 1. \\d: цифра
 2. \\s: пробельный символ
 3. \\b: совпадение на начале или конце слова
 3. **Квантификаторы:** определяют количество совпадений.
 Например:
 1. n+: строка с хотя бы одним n
 2. n\*: строка с нулём или более вхождений n
 3. n?: строка с нулём или одним вхождением n

---

## Что такое объект RegExp

- id: sudheerj-js-160
- tags: javascript, what-is-a-regexp-object
- level: junior

Объект RegExp — объект регулярного выражения с предопределёнными свойствами и методами. Простой пример использования:

      ```javascript
      var regexp = new RegExp("\\w+");
      console.log(regexp);
      // expected output: /\w+/
      ```

---

## Как искать паттерн в строке

- id: sudheerj-js-161
- tags: javascript, how-do-you-search-a-string-for-a-pattern
- level: middle

Метод `test()` регулярного выражения ищет паттерн в строке и возвращает true или false.

      ```javascript
      var pattern = /you/;
      console.log(pattern.test("How are you?")); //true
      ```

---

## Для чего нужен метод exec

- id: sudheerj-js-162
- tags: javascript, what-is-the-purpose-of-exec-method
- level: junior

Метод `exec` похож на `test`, но выполняет поиск совпадения в указанной строке и возвращает массив результатов или null, а не true/false.

      ```javascript
      var pattern = /you/;
      console.log(pattern.exec("How are you?")); //["you", index: 8, input: "How are you?", groups: undefined]
      ```

---

## Как изменить стиль HTML-элемента

- id: sudheerj-js-163
- tags: javascript, how-do-you-change-the-style-of-a-html-el
- level: middle

Стиль inline или className HTML-элемента можно изменить через DOM в JavaScript.

 1. **Свойство style:** inline-стиль изменяется через свойство style

      ```javascript
      document.getElementById("title").style.fontSize = "30px";
      ```

 2. **Свойство className:** класс элемента легко изменить через className

      ```javascript
      document.getElementById("title").className = "custom-title";
      ```

---

## Чему будет равен результат 1+2+'3'

- id: sudheerj-js-164
- tags: javascript, what-would-be-the-result-of-1-2-3
- level: middle

Результат будет `33`. Поскольку `1` и `2` — числа, сумма первых двух операндов даёт число `3`. Следующий операнд — строка, поэтому `3` (число) и `3` (строка) конкатенируются в `33`. Другие операции, например `3 * '3'`, дают корректный числовой результат, потому что строка преобразуется в число.

---

## Что такое оператор debugger

- id: sudheerj-js-165
- tags: javascript, what-is-a-debugger-statement
- level: junior

Оператор `debugger` вызывает доступную функциональность отладки, например устанавливает breakpoint. Если отладка недоступна, оператор не имеет эффекта.
 Например, в функции ниже вставлен `debugger`, и выполнение останавливается на этой строке, как на breakpoint в исходном коде.

      ```javascript
      function getProfile() {
        // code goes here
        debugger;
        // code goes here
      }
      ```

---

## Для чего нужны точки останова при отладке

- id: sudheerj-js-166
- tags: javascript, what-is-the-purpose-of-breakpoints-in-de
- level: junior

После выполнения `debugger` и открытия окна отладчика можно установить breakpoints в коде JavaScript. На каждом breakpoint выполнение останавливается, и вы можете проверить значения. После проверки продолжите выполнение кнопкой play.

---

## Можно ли использовать зарезервированные слова как идентификаторы

- id: sudheerj-js-167
- tags: javascript, can-i-use-reserved-words-as-identifiers
- level: middle

Нет: зарезервированные слова не могут быть именами переменных, labels, объектов или функций. Простой пример:

      ```javascript
      var else = "hello"; // Uncaught SyntaxError: Unexpected token else
      ```

---

## Как определить мобильный браузер

- id: sudheerj-js-168
- tags: javascript, how-do-you-detect-a-mobile-browser
- level: middle

Можно использовать regex, который возвращает true или false в зависимости от того, открыт ли сайт в мобильном браузере.

      ```javascript
      window.mobilecheck = function () {
        var mobileCheck = false;
        (function (a) {
          if (
            /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(
              a
            ) ||
            /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
              a.substr(0, 4)
            )
          )
            mobileCheck = true;
        })(navigator.userAgent || navigator.vendor || window.opera);
        return mobileCheck;
      };
      ```

---

## Как определить мобильный браузер без регулярных выражений

- id: sudheerj-js-169
- tags: javascript, how-do-you-detect-a-mobile-browser-witho
- level: middle

Мобильный браузер можно определить перебором устройств и сравнением user agent. Альтернатива использованию RegExp:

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

---

## Как получить ширину и высоту изображения в JS

- id: sudheerj-js-170
- tags: javascript, how-do-you-get-the-image-width-and-heigh
- level: middle

Изображение можно получить в коде и проверить размеры (ширину и высоту) в JavaScript.

      ```javascript
      var img = new Image();
      img.onload = function () {
        console.log(this.width + "x" + this.height);
      };
      img.src = "http://www.google.com/intl/en_ALL/images/logo.gif";
      ```

---

## Как выполнить синхронный HTTP-запрос

- id: sudheerj-js-171
- tags: javascript, how-do-you-make-synchronous-http-request
- level: middle

Браузеры предоставляют объект XMLHttpRequest для синхронных HTTP-запросов из JavaScript.

      ```javascript
      function httpGet(theUrl) {
        var xmlHttpReq = new XMLHttpRequest();
        xmlHttpReq.open("GET", theUrl, false); // false for synchronous request
        xmlHttpReq.send(null);
        return xmlHttpReq.responseText;
      }
      ```

---

## Как выполнить асинхронный HTTP-запрос

- id: sudheerj-js-172
- tags: javascript, how-do-you-make-asynchronous-http-reques
- level: middle

Браузеры предоставляют объект XMLHttpRequest для асинхронных HTTP-запросов из JavaScript, если третий параметр `open()` равен true.

      ```javascript
      function httpGetAsync(theUrl, callback) {
        var xmlHttpReq = new XMLHttpRequest();
        xmlHttpReq.onreadystatechange = function () {
          if (xmlHttpReq.readyState == 4 && xmlHttpReq.status == 200)
            callback(xmlHttpReq.responseText);
        };
        xmlHttpReq.open("GET", theUrl, true); // true for asynchronous
        xmlHttpReq.send(null);
      }
      ```

 Сегодня это считается устаревшим: асинхронный вызов `fetch` (в браузерах после 2016 года) простее и надёжнее.

---

## Как конвертировать дату в другой часовой пояс в JavaScript

- id: sudheerj-js-173
- tags: javascript, how-do-you-convert-date-to-another-timez
- level: middle

Метод `toLocaleString()` конвертирует дату из одного часового пояса в другой. Например, текущую дату в британском формате:

      ```javascript
      console.log(new Date().toLocaleString("en-GB", { timeZone: "UTC" })); //29/06/2019, 09:56:00
      ```

---

## Какие свойства используются для получения размера окна

- id: sudheerj-js-174
- tags: javascript, what-are-the-properties-used-to-get-size
- level: junior

Для размера окна используются свойства innerWidth, innerHeight, clientWidth, clientHeight объектов window, document element и document body. Комбинация этих свойств:

      ```javascript
      var width =
        window.innerWidth ||
        document.documentElement.clientWidth ||
        document.body.clientWidth;

      var height =
        window.innerHeight ||
        document.documentElement.clientHeight ||
        document.body.clientHeight;
      ```

---

## Что такое условный оператор в JavaScript

- id: sudheerj-js-175
- tags: javascript, what-is-a-conditional-operator-in-javasc
- level: junior

Условный (тернарный) оператор — единственный оператор JavaScript с тремя операндами; он заменяет короткую форму `if`.

      ```javascript
      var isAuthenticated = false;
      console.log(
        isAuthenticated ? "Hello, welcome" : "Sorry, you are not authenticated"
      ); // Sorry, you are not authenticated
      ```

---

## Можно ли применять цепочку вызовов на условном операторе

- id: sudheerj-js-176
- tags: javascript, can-you-apply-chaining-on-conditional-op
- level: middle

Да, условные операторы можно выстраивать в цепочку, аналогично **`if … else if … else if … else`**. Синтаксис:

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

      // The above conditional operator is equivalent to:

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

---

## Какие способы выполнить JavaScript после загрузки страницы

- id: sudheerj-js-177
- tags: javascript, what-are-the-ways-to-execute-javascript-
- level: junior

JavaScript после загрузки страницы можно выполнить несколькими способами:

 1. **window.onload:**

      ```javascript
      window.onload = function ...
      ```

 2. **document.onload:**

      ```javascript
      document.onload = function ...
      ```

 3. **body onload:**

      ```javascript
      <body onload="script();">
      ```

---

## В чём разница между __proto__ и prototype

- id: sudheerj-js-178
- tags: javascript, what-is-the-difference-between-proto-and
- level: junior

Объект `__proto__` участвует в цепочке поиска методов и свойств. `prototype` — объект, из которого строится `__proto__` при создании объекта через оператор `new` (особый вариант вызова функции).

      ```javascript
      new Employee().__proto__ === Employee.prototype;
      new Employee().prototype === undefined;
      ```

 Дополнительные различия:

 | Свойство | Prototype | proto |
 | -------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
 | Доступ | Все функции-конструкторы имеют свойство prototype | Все объекты имеют свойство \_\_proto\_\_ |
 | Назначение | Снижает потери памяти: одна копия функции | Используется в цепочке поиска для методов, конструкторов и т.д. |
 | ECMAScript | Введено в ES6 | Введено в ES5 |
 | Использование | Используется часто | Используется редко |

---

## Пример, когда точка с запятой действительно нужна

- id: sudheerj-js-179
- tags: javascript, can-you-give-an-example-of-when-you-real
- level: middle

Рекомендуется ставить точку с запятой после каждой инструкции в JavaScript. Например, в случае ниже (IIFE — Immediately Invoked Function Expression) при отсутствии точки с запятой в runtime выбрасывается ошибка «... is not a function».

      ```javascript
      // define a function
      var fn = (function () {
        //...
      })(
        // semicolon missing at this line

        // then execute some code inside a closure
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
      ```

 В этом случае вторую функцию передают как аргумент первой, а затем пытаются вызвать результат первого вызова как функцию. Второй вызов завершится ошибкой «... is not a function» в runtime.

---

## Что такое метод freeze

- id: sudheerj-js-180
- tags: javascript, what-is-the-freeze-method
- level: junior

Метод **`freeze()`** «замораживает» объект: новые свойства не добавляются, удаление запрещено, enumerability, configurability и writability существующих свойств не меняются. Возвращается тот же объект, а не копия.

      ```javascript
      const obj = {
        prop: 100,
      };

      Object.freeze(obj);
      obj.prop = 200; // Throws an error in strict mode

      console.log(obj.prop); //100
      ```

 Замораживание применяется только к свойствам верхнего уровня, не к вложенным объектам.
 Например, заморозим объект user с вложенным employment и увидим, что вложенные данные всё ещё можно изменить.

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

 **Примечание:** TypeError, если аргумент не объект.

---

## Для чего нужен метод freeze

- id: sudheerj-js-181
- tags: javascript, what-is-the-purpose-of-the-freeze-method
- level: junior

Основные преимущества метода freeze:

 1. Замораживает объекты и массивы.
 2. Делает объект неизменяемым.

---

## Зачем использовать метод freeze

- id: sudheerj-js-182
- tags: javascript, why-do-i-need-to-use-the-freeze-method
- level: middle

В объектно-ориентированном подходе существующий API может содержать элементы, которые не предназначены для расширения, изменения или повторного использования вне текущего контекста. Метод freeze работает аналогично ключевому слову `final` в других языках.

---

## Как определить языковые настройки браузера

- id: sudheerj-js-183
- tags: javascript, how-do-you-detect-a-browser-language-pre
- level: middle

Через объект navigator можно определить предпочтительный язык браузера:

      ```javascript
      var language =
        (navigator.languages && navigator.languages[0]) || // Chrome / Firefox
        navigator.language || // All browsers
        navigator.userLanguage; // IE <= 10

      console.log(language);
      ```

---

## Как преобразовать строку в title case в JavaScript

- id: sudheerj-js-184
- tags: javascript, how-to-convert-a-string-to-title-case-wi
- level: middle

Title case — первая буква каждого слова в верхнем регистре. Преобразование строки:

      ```javascript
      function toTitleCase(str) {
        return str.replace(/\w\S*/g, function (txt) {
          return txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase();
        });
      }
      toTitleCase("good morning john"); // Good Morning John
      ```

---

## Как определить, что JavaScript отключён на странице

- id: sudheerj-js-185
- tags: javascript, how-do-you-detect-if-javascript-is-disab
- level: middle

Тег `<noscript>` определяет, отключён ли JavaScript. Код внутри `<noscript>` выполняется, когда JavaScript отключён, и обычно показывает альтернативный контент.

      ```javascript
      <script type="javascript">
          // JS related code goes here
      </script>
      <noscript>
          <a href="next_page.html?noJS=true">JavaScript is disabled in the page. Please click Next Page</a>
      </noscript>
      ```

---

## Какие операторы поддерживает JavaScript

- id: sudheerj-js-186
- tags: javascript, what-are-various-operators-supported-by-
- level: junior

Оператор выполняет математические и логические операции над значением или операндом. В JavaScript поддерживаются следующие операторы:

 1. **Арифметические:** + (сложение), – (вычитание), \* (умножение), / (деление), % (остаток), ++ (инкремент), – – (декремент)
 2. **Сравнения:** == (равно), != (не равно), === (равно с учётом типа), > (больше), >= (больше или равно), < (меньше), <= (меньше или равно)
 3. **Логические:** && (логическое AND), || (логическое OR), ! (логическое NOT)
 4. **Присваивания:** = (присваивание), += (сложение с присваиванием), –= (вычитание с присваиванием), \*= (умножение с присваиванием), /= (деление с присваиванием), %= (остаток с присваиванием)
 5. **Тернарный:** условный оператор (: ?)
 6. **typeof:** определяет тип переменной. Синтаксис: `typeof variable`

---

## Что такое rest-параметр

- id: sudheerj-js-187
- tags: javascript, what-is-a-rest-parameter
- level: junior

Rest parameter — улучшенный способ работы с параметрами функции: неопределённое число аргументов представляется как массив. Синтаксис:

      ```javascript
      function f(a, b, ...theArgs) {
        // ...
      }
      ```

 Например, функция sum с динамическим числом параметров:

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

 **Примечание:** Rest parameter добавлен в ES2015 (ES6)

---

## Что происходит, если rest-параметр не последний аргумент

- id: sudheerj-js-188
- tags: javascript, what-happens-if-you-do-not-use-rest-para
- level: middle

Rest parameter должен быть последним аргументом: он собирает все оставшиеся аргументы в массив. Определение функции как ниже не имеет смысла и выбросит ошибку.

      ```javascript
      function someFunc(a,…b,c){
      //You code goes here
      return;
      }
      ```

---

## Какие побитовые операторы доступны в JavaScript

- id: sudheerj-js-189
- tags: javascript, what-are-the-bitwise-operators-available
- level: junior

Список побитовых логических операторов в JavaScript:

 1. Побитовое AND ( & )
 2. Побитовое OR ( | )
 3. Побитовое XOR ( ^ )
 4. Побитовое NOT ( ~ )
 5. Сдвиг влево ( << )
 6. Сдвиг вправо с сохранением знака ( >> )
 7. Сдвиг вправо с заполнением нулями ( >>> )

---

## Что такое spread operator

- id: sudheerj-js-190
- tags: javascript, what-is-a-spread-operator
- level: junior

Spread operator раскрывает iterable (массивы / объекты / строки) в отдельные аргументы или элементы. Пример:

      ```javascript
      function calculateSum(x, y, z) {
        return x + y + z;
      }

      const numbers = [1, 2, 3];

      console.log(calculateSum(...numbers)); // 6
      ```

---

## Как определить, заморожен ли объект

- id: sudheerj-js-191
- tags: javascript, how-do-you-determine-whether-object-is-f
- level: middle

Метод `Object.isFrozen()` определяет, заморожен ли объект. Объект заморожен, если выполняются все условия:

 1. Не extensible.
 2. Все свойства non-configurable.
 3. Все data properties non-writable.
 Использование:

      ```javascript
      const object = {
        property: "Welcome JS world",
      };
      Object.freeze(object);
      console.log(Object.isFrozen(object));
      ```

---

## Как сравнить два значения через Object

- id: sudheerj-js-192
- tags: javascript, how-do-you-determine-two-values-same-or-
- level: middle

Метод `Object.is()` определяет, являются ли два значения одним и тем же. Примеры с разными типами:

      ```javascript
      Object.is("hello", "hello"); // true
      Object.is(window, window); // true
      Object.is([], []); // false
      ```

 Два значения считаются идентичными, если выполняется одно из условий:

 1. оба undefined
 2. оба null
 3. оба true или оба false
 4. обе строки одинаковой длины с одинаковыми символами в том же порядке
 5. один и тот же объект (одинаковая ссылка)
 6. оба числа и
 оба +0
 оба -0
 оба NaN
 оба не ноль, не NaN и с одинаковым значением.

---

## Для чего используется метод Object.is

- id: sudheerj-js-193
- tags: javascript, what-is-the-purpose-of-using-object-is-m
- level: junior

Применения метода `Object.is`:

 1. Сравнение двух строк.
 2. Сравнение двух чисел.
 3. Сравнение знака двух чисел.
 4. Сравнение двух объектов.

---

## Как скопировать свойства из одного объекта в другой

- id: sudheerj-js-194
- tags: javascript, how-do-you-copy-properties-from-one-obje
- level: middle

Метод `Object.assign()` копирует значения и свойства из одного или нескольких исходных объектов в целевой объект. Возвращает целевой объект со скопированными свойствами. Синтаксис:

      ```javascript
      Object.assign(target, ...sources);
      ```

 Пример с одним исходным и одним целевым объектом:

      ```javascript
      const target = { a: 1, b: 2 };
      const source = { b: 3, c: 4 };

      const returnedTarget = Object.assign(target, source);

      console.log(target); // { a: 1, b: 3, c: 4 }

      console.log(returnedTarget); // { a: 1, b: 3, c: 4 }
      ```

 Как видно из кода, общее свойство (`b`) из исходного объекта перезаписывает значение в целевом.

---

## Применения метода assign

- id: sudheerj-js-195
- tags: javascript, what-are-the-applications-of-the-assign-
- level: junior

Основные применения `Object.assign()`:

 1. Клонирование объекта.
 2. Объединение объектов с общими свойствами.

---

## Что такое proxy object

- id: sudheerj-js-196
- tags: javascript, what-is-a-proxy-object
- level: senior

Объект Proxy определяет кастомное поведение для базовых операций: поиск свойств, присваивание, перечисление, вызов функций и т.д.

 Proxy создаётся с двумя параметрами: target (объект для проксирования) и handler (методы перехвата операций). Синтаксис:

      ```javascript
      var p = new Proxy(target, handler);
      ```

 Примеры proxy-объекта и настройки поиска через обработчик get:

      ```javascript
      //Example1:

      const person = {
        name: "Sudheer Jonna",
        age: 35,
      };

      const handler = {
        get(target, prop) {
          if (prop === "name") {
            return "Mr. " + target[prop];
          }
          return target[prop];
        },
      };

      const proxy = new Proxy(person, handler);

      //Example2:

      var handler1 = {
        get: function (obj, prop) {
          return prop in obj ? obj[prop] : 100;
        },
      };

      var p = new Proxy({}, handler1);
      p.a = 10;
      p.b = null;

      console.log(p.a, p.b); // 10, null
      console.log("c" in p, p.c); // false, 100
      ```

 В коде выше `get` handler определяет поведение proxy при операциях с ним. Proxy часто используют для:

 1. Логирования
 2. Аутентификации или авторизации
 3. Привязка данных и observables
 4. Валидации параметров функций

 **Примечание:** Функция добавлена в ES6.

---

## Для чего нужен метод seal

- id: sudheerj-js-197
- tags: javascript, what-is-the-purpose-of-the-seal-method
- level: junior

Метод `Object.seal()` «запечатывает» объект: новые свойства не добавляются, существующие становятся неконфигурируемыми (non-configurable). **Значения существующих изменяемых (writable) свойств всё ещё можно менять.** Следующий уровень неизменяемости — [`Object.freeze()`](#what-is-a-freeze-method). Пример `seal()`:

      ```javascript
      const object = {
        property: "Welcome JS world",
      };
      Object.seal(object);
      object.property = "Welcome to object world";
      console.log(Object.isSealed(object)); // true
      delete object.property; // You cannot delete when sealed
      console.log(object.property); //Welcome to object world
      ```

---

## Применения метода seal

- id: sudheerj-js-198
- tags: javascript, what-are-the-applications-of-the-seal-me
- level: junior

Основные применения `Object.seal()`:

 1. Запечатывание объектов и массивов.
 2. Делает свойства объекта non-configurable.

---

## Различия между методами freeze и seal

- id: sudheerj-js-199
- tags: javascript, what-are-the-differences-between-the-fre
- level: junior

При `Object.freeze()` свойства становятся неизменяемыми и их нельзя менять. При `Object.seal()` существующие свойства объекта можно изменять.

---

## Как определить, запечатан ли объект

- id: sudheerj-js-200
- tags: javascript, how-do-you-determine-if-an-object-is-sea
- level: middle

Метод `Object.isSealed()` определяет, запечатан ли объект. Объект запечатан, если:

 1. Не extensible.
 2. Все свойства non-configurable.
 3. Свойства не removable (но не обязательно non-writable).
 Пример:

      ```javascript
      const object = {
        property: "Hello, Good morning",
      };

      Object.seal(object); // Using seal() method to seal the object

      console.log(Object.isSealed(object)); // checking whether the object is sealed or not
      ```

---

## Как получить enumerable пары ключ-значение

- id: sudheerj-js-201
- tags: javascript, how-do-you-get-enumerable-key-and-value-
- level: middle

Метод `Object.entries()` возвращает массив собственных enumerable string-keyed свойств объекта в виде пар [key, value] в том же порядке, что и `for...in`. Пример `Object.entries()`:

      ```javascript
      const object = {
        a: "Good morning",
        b: 100,
      };

      for (let [key, value] of Object.entries(object)) {
        console.log(`${key}: ${value}`); // a: 'Good morning'
        // b: 100
      }
      ```

 **Примечание:** Порядок не гарантирован для определённого объекта.

---

## Главное различие между Object.values и Object.entries

- id: sudheerj-js-202
- tags: javascript, what-is-the-main-difference-between-obje
- level: junior

`Object.values()` работает аналогично `Object.entries()`, но возвращает массив значений, а не пар [key, value].

      ```javascript
      const object = {
        a: "Good morning",
        b: 100,
      };

      for (let value of Object.values(object)) {
        console.log(`${value}`); // 'Good morning \n100'
      }
      ```

---

## Как получить список ключей объекта

- id: sudheerj-js-203
- tags: javascript, how-can-you-get-the-list-of-keys-of-any-
- level: middle

Метод `Object.keys()` возвращает массив собственных имён свойств объекта в том же порядке, что при обычном переборе. Например, ключи объекта user:

      ```javascript
      const user = {
        name: "John",
        gender: "male",
        age: 40,
      };

      console.log(Object.keys(user)); //['name', 'gender', 'age']
      ```

---

## Как создать объект с прототипом

- id: sudheerj-js-204
- tags: javascript, how-do-you-create-an-object-with-a-proto
- level: middle

Метод `Object.create()` создаёт новый объект с указанным объектом-прототипом и свойствами; существующий объект используется как прототип нового. Возвращает новый объект с указанным прототипом и свойствами.

      ```javascript
      const user = {
        name: "John",
        printInfo: function () {
          console.log(`My name is ${this.name}.`);
        },
      };

      const admin = Object.create(user);

      admin.name = "Nick"; // Remember that "name" is a property set on "admin" but not on "user" object

      admin.printInfo(); // My name is Nick
      ```

---

## Что такое WeakSet

- id: sudheerj-js-205
- tags: javascript, what-is-a-weakset
- level: senior

`WeakSet` хранит коллекцию объектов со слабыми (weak) ссылками. Синтаксис:

      ```javascript
      new WeakSet([iterable]);
      ```

 Пример поведения:

      ```javascript
      var ws = new WeakSet();
      var user = {};
      ws.add(user);
      ws.has(user); // true
      ws.delete(user); // removes user from the set
      ws.has(user); // false, user has been removed
      ```

---

## Различия между WeakSet и Set

- id: sudheerj-js-206
- tags: javascript, what-are-the-differences-between-weakset
- level: senior

Главное различие: ссылки на объекты в `Set` сильные, в `WeakSet` — слабые. Объект в `WeakSet` может быть удалён сборщиком мусора, если на него нет других ссылок.
 Другие различия:

 1. `Set` хранит любые значения, `WeakSet` — только объекты
 2. `WeakSet` не имеет свойства size, в отличие от `Set`
 3. `WeakSet` не имеет методов clear, keys, values, entries, forEach
 4. `WeakSet` не iterable

---

## Методы WeakSet

- id: sudheerj-js-207
- tags: javascript, list-down-the-collection-of-methods-avai
- level: senior

Методы `WeakSet`:

 1. `add(value)`: добавляет объект с указанным значением
 2. `delete(value)`: удаляет значение из коллекции
 3. `has(value)`: true, если значение есть в коллекции, иначе false

 Пример всех методов:

      ```javascript
      var weakSetObject = new WeakSet();
      var firstObject = {};
      var secondObject = {};
      // add(value)
      weakSetObject.add(firstObject);
      weakSetObject.add(secondObject);
      console.log(weakSetObject.has(firstObject)); //true
      weakSetObject.delete(secondObject);
      ```

---

## Что такое WeakMap

- id: sudheerj-js-208
- tags: javascript, what-is-a-weakmap
- level: senior

`WeakMap` — коллекция пар ключ/значение, где ключи слабо ссылаются на объекты. Ключи должны быть объектами, значения — любые. Синтаксис:

      ```javascript
      new WeakMap([iterable]);
      ```

 Пример поведения:

      ```javascript
      var ws = new WeakMap();
      var user = {};
      ws.set(user);
      ws.has(user); // true
      ws.delete(user); // removes user from the map
      ws.has(user); // false, user has been removed
      ```

---

## Различия между WeakMap и Map

- id: sudheerj-js-209
- tags: javascript, what-are-the-differences-between-weakmap
- level: senior

Главное отличие: ссылки на ключи-объекты в `Map` сильные, а в `WeakMap` — слабые. Ключ-объект в `WeakMap` может быть собран сборщиком мусора, если на него нет других ссылок.
 Другие отличия:

 1. `Map` может хранить ключи любого типа, тогда как `WeakMap` — только объекты
 2. У `WeakMap` нет свойства size, в отличие от `Map`
 3. У `WeakMap` нет методов clear, keys, values, entries, forEach
 4. `WeakMap` не итерируем

---

## Методы WeakMap

- id: sudheerj-js-210
- tags: javascript, list-down-the-collection-of-methods-avai
- level: senior

Методы `WeakMap`:

 1. `set(key, value)`: устанавливает значение для ключа в `WeakMap`. Возвращает `WeakMap`.
 2. `delete(key)`: удаляет значение, связанное с ключом.
 3. `has(key)`: Boolean — есть ли значение для ключа в `WeakMap`.
 4. `get(key)`: значение по ключу или undefined, если нет.
 Пример всех методов:

      ```javascript
      var weakMapObject = new WeakMap();
      var firstObject = {};
      var secondObject = {};
      // set(key, value)
      weakMapObject.set(firstObject, "John");
      weakMapObject.set(secondObject, 100);
      console.log(weakMapObject.has(firstObject)); //true
      console.log(weakMapObject.get(firstObject)); // John
      weakMapObject.delete(secondObject);
      ```

---

## Для чего нужен uneval

- id: sudheerj-js-211
- tags: javascript, what-is-the-purpose-of-uneval
- level: junior

`uneval()` — встроенная функция для создания строкового представления исходного кода объекта. Это функция верхнего уровня, не привязанная к объекту. Примеры:

      ```javascript
      var a = 1;
      uneval(a); // returns a String containing 1
      uneval(function user() {}); // returns "(function user(){})"
      ```

 Функция `uneval()` устарела. Рекомендуется использовать `toString()` для функций и `JSON.stringify()` в остальных случаях.

      ```javascript
      function user() {}
      console.log(user.toString()); // returns "(function user(){})"
      ```

---

## Как закодировать URL

- id: sudheerj-js-212
- tags: javascript, how-do-you-encode-an-url
- level: middle

Функция `encodeURI()` кодирует полный URI со спецсимволами, кроме (, / ? : @ & = + $ #).

      ```javascript
      var uri = "https://mozilla.org/?x=шеллы";
      var encoded = encodeURI(uri);
      console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B
      ```

---

## Как декодировать URL

- id: sudheerj-js-213
- tags: javascript, how-do-you-decode-an-url
- level: middle

Функция `decodeURI()` декодирует URI, ранее созданный `encodeURI()`.

      ```javascript
      var uri = "https://mozilla.org/?x=шеллы";
      var encoded = encodeURI(uri);
      console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B
      try {
        console.log(decodeURI(encoded)); // "https://mozilla.org/?x=шеллы"
      } catch (e) {
        // catches a malformed URI
        console.error(e);
      }
      ```

---

## Как напечатать содержимое веб-страницы

- id: sudheerj-js-214
- tags: javascript, how-do-you-print-the-contents-of-web-pag
- level: middle

Объект `window` предоставляет метод `print()` для печати содержимого текущего окна. Открывается диалог печати с настройками. Пример:

      ```html
      <input type="button" value="Print" onclick="window.print()" />
      ```

 **Примечание:** В большинстве браузеров выполнение блокируется, пока открыт диалог печати.

---

## Различия между uneval и eval

- id: sudheerj-js-215
- tags: javascript, what-is-the-difference-between-uneval-an
- level: junior

`uneval` возвращает исходный код объекта; `eval` выполняет противоположное — оценивает этот код в другой области памяти. Пример:

      ```javascript
      var msg = uneval(function greeting() {
        return "Hello, Good morning";
      });
      var greeting = eval(msg);
      greeting(); // returns "Hello, Good morning"
      ```

---

## Что такое анонимная функция

- id: sudheerj-js-216
- tags: javascript, what-is-an-anonymous-function
- level: junior

Анонимная функция — функция без имени. Обычно присваивается переменной или используется как callback. Синтаксис:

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

 Пример анонимной функции:

      ```javascript
      var x = function (a, b) {
        return a * b;
      };
      var z = x(5, 10);
      console.log(z); // 50
      ```

---

## Приоритет локальных и глобальных переменных

- id: sudheerj-js-217
- tags: javascript, what-is-the-precedence-order-between-loc
- level: junior

Локальная переменная имеет приоритет над глобальной с тем же именем. Пример:

      ```javascript
      var msg = "Good morning";
      function greeting() {
        msg = "Good Evening";
        console.log(msg); // Good Evening
      }
      greeting();
      ```

---

## Что такое accessor'ы в JavaScript

- id: sudheerj-js-218
- tags: javascript, what-are-javascript-accessors
- level: junior

ECMAScript 5 ввёл accessor'ы объектов JavaScript или вычисляемые свойства через getters и setters. Getters используют ключевое слово `get`, setters — `set`.

      ```javascript
      var user = {
        firstName: "John",
        lastName: "Abraham",
        language: "en",
        get lang() {
          return this.language;
        },
        set lang(lang) {
          this.language = lang;
        },
      };
      console.log(user.lang); // getter access lang as en
      user.lang = "fr";
      console.log(user.lang); // setter used to set lang as fr
      ```

---

## Как определить свойство на конструкторе Object

- id: sudheerj-js-219
- tags: javascript, how-do-you-define-property-on-object-con
- level: middle

Статический метод `Object.defineProperty()` определяет или изменяет свойство объекта и возвращает объект. Пример:

      ```javascript
      const newObject = {};

      Object.defineProperty(newObject, "newProperty", {
        value: 100,
        writable: false,
      });

      console.log(newObject.newProperty); // 100

      newObject.newProperty = 200; // It throws an error in strict mode due to writable setting
      ```

---

## Различия между get и defineProperty

- id: sudheerj-js-220
- tags: javascript, what-is-the-difference-between-get-and-d
- level: junior

Результат похож, если не использовать классы. При `get` свойство определяется на прототипе объекта, а при `Object.defineProperty()` — на том экземпляре, к которому применён метод.

---

## Каковы преимущества геттеров и сеттеров

- id: sudheerj-js-221
- tags: javascript, what-are-the-advantages-of-getters-and-s
- level: junior

Список преимуществ геттеров и сеттеров:

 1. Они обеспечивают более простой синтаксис
 2. Используются для определения вычисляемых свойств, или аксессоров в JS.
 3. Полезны для установления соответствия между свойствами и методами
 4. Могут обеспечить лучшее качество данных
 5. Полезны для выполнения действий «за кулисами» с инкапсулированной логикой.

---

## Можно ли добавить getters и setters через defineProperty

- id: sudheerj-js-222
- tags: javascript, can-i-add-getters-and-setters-using-defi
- level: middle

Да, через `Object.defineProperty()` можно добавить getters и setters. Ниже counter использует свойства increment, decrement, add и subtract:

      ```javascript
      var obj = { counter: 0 };

      // Define getters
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

      // Define setters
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

---

## Для чего нужен switch-case

- id: sudheerj-js-223
- tags: javascript, what-is-the-purpose-of-switch-case
- level: junior

`switch case` в JavaScript используется для ветвления. В некоторых случаях удобнее, чем `if-else`. Синтаксис:

      ```javascript
      switch (expression)
      {
          case value1:
              statement1;
              break;
          case value2:
              statement2;
              break;
          .
          .
          case valueN:
              statementN;
              break;
          default:
              statementDefault;
      }
      ```

 Вышеуказанный оператор множественного ветвления обеспечивает простой способ перенаправления выполнения в разные части кода в зависимости от значения выражения.

---

## Какие соглашения следует соблюдать при использовании switch case

- id: sudheerj-js-224
- tags: javascript, what-are-the-conventions-to-be-followed-
- level: junior

Список соглашений, которые следует учитывать:

 1. Выражение может быть типа number или string.
 2. Дублирующие значения для выражения не допускаются.
 3. Оператор default необязателен. Если выражение переданное в switch не совпадает с каким-либо значением case, выполнится оператор в блоке default.
 4. Оператор break используется внутри switch для завершения последовательности операторов.
 5. Оператор break необязателен. Но если его опустить, выполнение продолжится в следующий case.

---

## Что такое примитивные типы данных

- id: sudheerj-js-225
- tags: javascript, what-are-primitive-data-types
- level: junior

Примитивный тип данных — это данные, имеющие примитивное значение (без свойств и методов). Существует 7 типов примитивных данных.

 1. string
 2. number
 3. boolean
 4. null
 5. undefined
 6. bigint
 7. symbol

---

## Какие существуют способы доступа к свойствам объекта

- id: sudheerj-js-226
- tags: javascript, what-are-the-different-ways-to-access-ob
- level: junior

Существует 3 возможных способа доступа к свойству объекта.

 1. **Точечная нотация:** использует точку для доступа к свойствам

      ```javascript
      objectName.property;
      ```

 2. **Нотация с квадратными скобками:** использует квадратные скобки для доступа к свойствам

      ```javascript
      objectName["property"];
      ```

 3. **Нотация с выражением:** использует выражение в квадратных скобках

      ```javascript
      objectName[expression];
      ```

---

## Правила параметров функций

- id: sudheerj-js-227
- tags: javascript, what-are-the-function-parameter-rules
- level: junior

Функции JavaScript следуют правилам:

 1. В определении функции типы параметров не указаны.
 2. Типы переданных аргументов не проверяются.
 3. Количество полученных аргументов не проверяется.
 Пример:

      ```javascript
      function functionName(parameter1, parameter2, parameter3) {
        console.log(parameter1); // 1
      }
      functionName(1);
      ```

---

## Что такое объект ошибки (error object)

- id: sudheerj-js-228
- tags: javascript, what-is-an-error-object
- level: junior

Объект ошибки — это встроенный объект ошибки, который предоставляет информацию об ошибке при её возникновении. Он имеет два свойства: name и message. Например, следующая функция логирует детали ошибки:

      ```javascript
      try {
        greeting("Welcome");
      } catch (err) {
        console.log(err.name + "<br>" + err.message);
      }
      ```

---

## Когда возникает синтаксическая ошибка

- id: sudheerj-js-229
- tags: javascript, when-do-you-get-a-syntax-error
- level: middle

SyntaxError выбрасывается, если вы пытаетеся выполнить код с синтаксической ошибкой. Например, пропущенная кавычка в параметре функции ниже вызывает синтаксическую ошибку

      ```javascript
      try {
        eval("greeting('welcome)"); // Missing ' will produce an error
      } catch (err) {
        console.log(err.name);
      }
      ```

---

## Какие различные имена ошибок возвращает объект error

- id: sudheerj-js-230
- tags: javascript, what-are-the-different-error-names-from-
- level: junior

Существует 7 различных типов имён ошибок, возвращаемых из объекта error:
 | Имя ошибки | Описание |
 |---- | ---------
 | `AggregateError` | Ошибка, указывающая на возникновение нескольких ошибок |
 | `EvalError` | Ошибка в функции eval() |
 | `RangeError` | Ошибка с числом «вне допустимого диапазона» |
 | `ReferenceError` | Ошибка из-за недопустимой ссылки|
 | `SyntaxError` | Ошибка из-за синтаксической ошибки|
 | `TypeError` | Ошибка из-за ошибки типа |
 | `URIError` | Ошибка из-за encodeURI() |

---

## Операторы обработки ошибок

- id: sudheerj-js-231
- tags: javascript, what-are-the-various-statements-in-error
- level: junior

Операторы в обработке ошибок:

 1. **try:** тестирует блок кода на ошибки
 2. **catch:** обрабатывает ошибку
 3. **throw:** создаёт кастомные ошибки
 4. **finally:** выполняет код после try и catch независимо от результата

---

## Какие два типа циклов существуют в JavaScript

- id: sudheerj-js-232
- tags: javascript, what-are-the-two-types-of-loops-in-javas
- level: junior

1. **Циклы с проверкой на входе (Entry Controlled loops):** в этом типе цикла условие проверяется перед входом в тело цикла. Например, For Loop и While Loop относятся к этой категории.
 2. **Циклы с проверкой на выходе (Exit Controlled Loops):** в этом типе цикла условие проверяется или оценивается в конце тела цикла, т.е. тело цикла выполнится хотя бы один раз независимо от того, истинно условие или ложно. Например, цикл do-while относится к этой категории.

---

## Что такое Node.js

- id: sudheerj-js-233
- tags: javascript, what-is-nodejs
- level: junior

Node.js — серверная платформа, построенная на JavaScript runtime Chrome для простого создания быстрых и масштабируемых сетевых приложений. Это событийная, неблокирующая, асинхронная I/O runtime, использующая V8 JavaScript engine и библиотеку libuv.

---

## Что такое объект Intl

- id: sudheerj-js-234
- tags: javascript, what-is-the-intl-object
- level: junior

Объект `Intl` — namespace для ECMAScript Internationalization API: сравнение строк, форматирование чисел и даты/времени с учётом языка. Предоставляет конструкторы и языково-зависимые функции.

---

## Как выполнить форматирование даты и времени с учётом языка

- id: sudheerj-js-235
- tags: javascript, how-do-you-perform-language-specific-dat
- level: middle

Можно использовать объект `Intl.DateTimeFormat`, который является конструктором для объектов, обеспечивающих форматирование даты и времени с учётом языка. Посмотрим на это поведение на примере:

      ```javascript
      var date = new Date(Date.UTC(2019, 07, 07, 3, 0, 0));
      console.log(new Intl.DateTimeFormat("en-GB").format(date)); // 07/08/2019
      console.log(new Intl.DateTimeFormat("en-AU").format(date)); // 07/08/2019
      ```

---

## Что такое Iterator

- id: sudheerj-js-236
- tags: javascript, what-is-an-iterator
- level: junior

Iterator — объект, определяющий последовательность и возвращаемое значение при завершении. Реализует Iterator protocol с методом `next()`, который возвращает объект с `value` (следующее значение) и `done` (true, если последнее значение уже получено).

---

## Как работает синхронная итерация

- id: sudheerj-js-237
- tags: javascript, how-does-synchronous-iteration-works
- level: middle

Синхронная итерация была введена в ES6 и работает со следующим набором компонентов:

 **Iterable:** это объект, который может быть итерирован через метод, ключ которого — Symbol.iterator.

 **Iterator:** это объект, возвращаемый при вызове `[Symbol.iterator]()` на итерируемом объекте. Этот объект итератора оборачивает каждый итерируемый элемент в объект и возвращает его через метод `next()` один за другим.

 **IteratorResult:** это объект, возвращаемый методом `next()`. Объект содержит два свойства: свойство `value` содержит итерируемый элемент, а свойство `done` определяет, является ли элемент последним или нет.

 Продемонстрируем синхронную итерацию на массиве:

      ```javascript
      const iterable = ["one", "two", "three"];
      const iterator = iterable[Symbol.iterator]();
      console.log(iterator.next()); // { value: 'one', done: false }
      console.log(iterator.next()); // { value: 'two', done: false }
      console.log(iterator.next()); // { value: 'three', done: false }
      console.log(iterator.next()); // { value: 'undefined, done: true }
      ```

---

## Что такое event loop

- id: sudheerj-js-238
- tags: javascript, what-is-the-event-loop
- level: senior

Event loop непрерывно отслеживает call stack и event queue и проверяет, пуст ли call stack. Если call stack пуст и в event queue есть события, event loop извлекает событие из очереди и помещает в call stack. Call stack выполняет событие; новые события при выполнении добавляются в конец event queue.

 **Примечание:** Event loop позволяет Node.js выполнять неблокирующий I/O, хотя JavaScript однопоточный, передавая операции в системный kernel. Современные kernel'ы многопоточные и могут выполнять несколько операций в фоне.

---

## Что такое стек вызовов (call stack)

- id: sudheerj-js-239
- tags: javascript, what-is-the-call-stack
- level: junior

Стек вызовов — это структура данных для интерпретаторов JavaScript, чтобы отслеживать вызовы функций (создаёт контекст выполнения) в программе. Он имеет два основных действия:

 1. Каждый раз, когда вы вызываете функцию для её выполнения, вы помещаете её в стек.
 2. Когда выполнение завершено, функция удаляется из стека.

 Рассмотрим пример и его представление в виде диаграммы:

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

 Код выше обрабатывается в call stack так:

 3. Добавить `hungry()` в call stack и выполнить код.
 4. Добавить `eatFruits()` в call stack и выполнить код.
 5. Удалить `eatFruits()` из call stack.
 6. Удалить `hungry()` из call stack, так как стек пуст.

 ![Screenshot](images/call-stack.png)

---

## Что такое очередь событий (event queue)

- id: sudheerj-js-240
- tags: javascript, what-is-the-event-queue
- level: junior

Очередь событий следует структуре данных очереди. Она хранит асинхронные callback-функции для добавления в стек вызовов. Также известна как Callback Queue или Macrotask Queue.

 Когда стек вызовов получает асинхронную функцию, она перемещается в Web API. В зависимости от функции Web API выполняет её и ожидает результат. После завершения callback перемещается в очередь событий (callback промиса перемещается в очередь microtask).

 Цикл событий постоянно проверяет, пуст ли стек вызовов. Когда стек вызовов пуст и в очереди событий есть callback, цикл событий перемещает callback в стек вызовов. Но если в очереди microtask также есть callback, он перемещается первым. Очередь microtask имеет более высокий приоритет, чем очередь событий.

---

## Что такое декоратор (decorator)

- id: sudheerj-js-241
- tags: javascript, what-is-a-decorator
- level: junior

Декоратор — это выражение, которое вычисляется в функцию и принимает target, name и descriptor декоратора в качестве аргументов. Также он опционально возвращает descriptor декоратора для установки на целевой объект. Определим декоратор admin для класса user на этапе проектирования:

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

---

## Какие свойства предоставляет объект Intl

- id: sudheerj-js-242
- tags: javascript, what-are-the-properties-of-the-intl-obje
- level: junior

Список свойств, доступных на объекте `Intl`:

 1. **Collator:** объекты, обеспечивающие сравнение строк с учётом языка.
 2. **DateTimeFormat:** объекты, обеспечивающие форматирование даты и времени с учётом языка.
 3. **ListFormat:** объекты, обеспечивающие форматирование списков с учётом языка.
 4. **NumberFormat:** объекты, обеспечивающие форматирование чисел с учётом языка.
 5. **PluralRules:** объекты, обеспечивающие форматирование с учётом множественного числа и языковые правила для множественного числа.
 6. **RelativeTimeFormat:** объекты, обеспечивающие форматирование относительного времени с учётом языка.

---

## Что такое унарный оператор

- id: sudheerj-js-243
- tags: javascript, what-is-an-unary-operator
- level: junior

Унарный оператор (+) преобразует переменную в число. Если преобразование невозможно, результат всё равно number с значением NaN. Пример:

      ```javascript
      var x = "100";
      var y = +x;
      console.log(typeof x, typeof y); // string, number

      var a = "Hello";
      var b = +a;
      console.log(typeof a, typeof b, b); // string, number, NaN
      ```

---

## Как сортировать элементы в массиве

- id: sudheerj-js-244
- tags: javascript, how-do-you-sort-elements-in-an-array
- level: middle

Метод `sort()` используется для сортировки элементов массива на месте и возвращает отсортированный массив. Порядок сортировки по умолчанию — по возрастанию, на основе Unicode порядка строк. Пример использования:

      ```javascript
      var months = ["Aug", "Sep", "Jan", "June"];
      months.sort();
      console.log(months); //  ["Aug", "Jan", "June", "Sep"]
      ```

 **Beware:** `sort()` изменяет оригинальный массив.

---

## Для чего нужна compareFunction при сортировке массивов

- id: sudheerj-js-245
- tags: javascript, what-is-the-purpose-of-comparefunction-w
- level: junior

compareFunction используется для определения порядка сортировки. Если опущена, элементы массива преобразуются в строки, затем сортируются в соответствии с Unicode кодовой точкой каждого символа.

 Рассмотрим пример использования compareFunction:

      ```javascript
      let numbers = [1, 2, 5, 3, 4];
      numbers.sort((a, b) => b - a);
      console.log(numbers); // [5, 4, 3, 2, 1]
      ```

---

## Как развернуть массив

- id: sudheerj-js-246
- tags: javascript, how-do-you-reverse-an-array
- level: middle

Метод `reverse()` разворачивает элементы массива. Полезен для сортировки по убыванию. Пример `reverse()`:

      ```javascript
      let numbers = [1, 2, 5, 3, 4];
      numbers.sort((a, b) => b - a);
      numbers.reverse();
      console.log(numbers); // [1, 2, 3, 4 ,5]
      ```

---

## Как найти минимальное и максимальное значения в массиве

- id: sudheerj-js-247
- tags: javascript, how-do-you-find-the-min-and-max-values-i
- level: middle

Можно использовать методы `Math.min` и `Math.max` на переменных массива для нахождения минимального и максимального элементов в массиве. Создадим две функции для нахождения минимального и максимального значения в массиве:

      ```javascript
      var marks = [50, 20, 70, 60, 45, 30];
      function findMin(arr) {
        return Math.min.apply(null, arr);
      }
      function findMax(arr) {
        return Math.max.apply(null, arr);
      }

      console.log(findMin(marks));
      console.log(findMax(marks));
      ```

---

## Как найти минимальное и максимальное значения без функций Math

- id: sudheerj-js-248
- tags: javascript, how-do-you-find-the-min-and-max-values-w
- level: middle

Можно написать функции, которые перебирают массив, сравнивая каждое значение с наименьшим или наибольшим значением для нахождения минимального и максимального значений. Создадим эти функции:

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
        return max;
      }

      console.log(findMin(marks));
      console.log(findMax(marks));
      ```

---

## Что такое пустой оператор и для чего он нужен

- id: sudheerj-js-249
- tags: javascript, what-is-an-empty-statement-and-purpose-o
- level: junior

Пустой оператор — это точка с запятой (;), указывающая, что оператор не будет выполнен, даже если синтаксис JavaScript требует его. Поскольку с пустым оператором нет действия, можно подумать, что его использование довольно редкое, но пустой оператор иногда полезен, когда нужно создать цикл с пустым телом. Например, можно инициализировать массив нулевыми значениями следующим образом:

      ```javascript
      // Initialize an array a
      for (let i = 0; i < a.length; a[i++] = 0);
      ```

---

## Как получить метаданные модуля

- id: sudheerj-js-250
- tags: javascript, how-do-you-get-the-metadata-of-a-module
- level: middle

Можно использовать объект `import.meta`, который является мета-свойством, предоставляющим контекстно-зависимые метаданные JavaScript модулю. Он содержит информацию о текущем модуле, например URL модуля. В браузерах вы можете получить разные метаданные, чем в NodeJS.

      ```javascript
      <script type="module" src="welcome-module.js"></script>;
      console.log(import.meta); // { url: "file:///home/user/welcome-module.js" }
      ```

---

## Что такое оператор запятой (comma operator)

- id: sudheerj-js-251
- tags: javascript, what-is-the-comma-operator
- level: junior

Оператор запятой используется для вычисления каждого из его операндов слева направо и возвращает значение последнего операнда. Это совершенно отличается от использования запятой внутри массивов, объектов и аргументов и параметров функций. Например, использование для числовых выражений будет следующим:

      ```javascript
      var x = 1;
      x = (x++, x);

      console.log(x); // 2
      ```

---

## Каково преимущество оператора запятой

- id: sudheerj-js-252
- tags: javascript, what-is-the-advantage-of-the-comma-opera
- level: junior

Обычно используется для включения нескольких выражений в место, которое требует одно выражение. Одно из распространённых применений оператора запятой — передача нескольких параметров в цикле `for`. Например, цикл for ниже использует несколько выражений в одном месте с помощью оператора запятой:

      ```javascript
      for (var a = 0, b =10; a <= 10; a++, b--)
      ```

 You can also use the comma operator in a return statement where it processes before returning.

      ```javascript
      function myFunction() {
        var a = 1;
        return (a += 10), a; // 11
      }
      ```

---

## Что такое TypeScript

- id: sudheerj-js-253
- tags: javascript, what-is-typescript
- level: junior

TypeScript — типизированное надмножество JavaScript, созданное Microsoft, которое добавляет опциональные типы, классы
 и многие другие возможности, и компилируется в обычный JavaScript. Angular полностью построен на TypeScript и используется как основной язык там. Можно установить его глобально:

      ```bash
      npm install -g typescript
      ```

 Рассмотрим простой пример использования TypeScript:

      ```typescript
      function greeting(name: string): string {
        return "Hello, " + name;
      }

      let user = "Sudheer";

      console.log(greeting(user));
      ```

 Метод greeting позволяет только строковый тип в качестве аргумента.

---

## Какие различия между JavaScript и TypeScript

- id: sudheerj-js-254
- tags: javascript, what-are-the-differences-between-javascr
- level: junior

Список различий между JavaScript и TypeScript:

 | Свойство | TypeScript | JavaScript |
 | ------------------- | ------------------------------------- | ----------------------------------------------- |
 | Парадигма языка | Объектно-ориентированный язык программирования | Мультипарадигмальный язык |
 | Поддержка типизации | Поддерживает статическую типизацию | Динамическая типизация |
 | Модули | Поддерживаются | Не поддерживаются |
 | Интерфейсы | Имеет концепцию интерфейсов | Не поддерживает интерфейсы |
 | Опциональные параметры | Функции поддерживают опциональные параметры | Нет поддержки опциональных параметров для функций |

---

## Каковы преимущества TypeScript перед JavaScript

- id: sudheerj-js-255
- tags: javascript, what-are-the-advantages-of-typescript-ov
- level: junior

Ниже перечислены некоторые преимущества TypeScript перед JavaScript:

 1. TypeScript способен находить ошибки на этапе компиляции уже во время разработки, что снижает количество ошибок во время выполнения. JavaScript же является интерпретируемым языком.
 2. TypeScript — строго типизированный язык или поддерживает статическую типизацию, что позволяет проверять корректность типов на этапе компиляции. В JavaScript такой возможности нет.
 3. Компилятор TypeScript может компилировать файлы `.ts` в ES3, ES4 и ES5, в отличие от возможностей ES6 в JavaScript, которые могут не поддерживаться в некоторых браузерах.

---

## Что такое инициализатор объекта (object initializer)

- id: sudheerj-js-256
- tags: javascript, what-is-an-object-initializer
- level: junior

Инициализатор объекта — это выражение, описывающее инициализацию объекта. Синтаксис этого выражения представлен в виде списка пар имён свойств и связанных значений объекта, разделённых запятыми и заключённых в фигурные скобки ({}). Это также известно как литеральная нотация. Это один из способов создания объекта.

      ```javascript
      var initObject = { a: "John", b: 50, c: {} };

      console.log(initObject.a); // John
      ```

---

## Что такое метод конструктора

- id: sudheerj-js-257
- tags: javascript, what-is-a-constructor-method
- level: junior

Метод конструктора — специальный метод для создания и инициализации объекта, созданного внутри класса. Если метод конструктора не указан, используется конструктор по умолчанию. Пример использования конструктора:

      ```javascript
      class Employee {
        constructor() {
          this.name = "John";
        }
      }

      var employeeObject = new Employee();

      console.log(employeeObject.name); // John
      ```

---

## Что произойдёт, если написать конструктор более одного раза в классе

- id: sudheerj-js-258
- tags: javascript, what-happens-if-you-write-constructor-mo
- level: middle

«constructor» в классе — специальный метод, и он должен быть определён только один раз в классе, т.е. если вы напишете метод конструктора более одного раза в классе, будет выброшена ошибка `SyntaxError`.

      ```javascript
       class Employee {
         constructor() {
           this.name = "John";
         }
         constructor() {   //  Uncaught SyntaxError: A class may only have one constructor
           this.age = 30;
         }
       }

       var employeeObject = new Employee();

       console.log(employeeObject.name);
      ```

 Этот конструктор вызывается с помощью специального вызова функции `new` (см. пример выше).

---

## Как вызвать конструктор родительского класса

- id: sudheerj-js-259
- tags: javascript, how-do-you-call-the-constructor-of-a-par
- level: middle

Можно использовать ключевое слово `super` для вызова конструктора родительского класса. Помните, что `super()` должен быть вызван перед использованием ссылки `this`. В противном случае это вызовет ошибку ссылки. Посмотрим на использование:

      ```javascript
      class Square extends Rectangle {
        constructor(length) {
          super(length, length);
          this.name = "Square";
        }

        get area() {
          return this.width * this.height;
        }

        set area(value) {
          this.area = value;
        }
      }
      ```

---

## Как получить прототип объекта

- id: sudheerj-js-260
- tags: javascript, how-do-you-get-the-prototype-of-an-objec
- level: middle

Можно использовать метод `Object.getPrototypeOf(obj)` для возврата прототипа указанного объекта, т.е. значения внутреннего свойства `prototype`. Если нет унаследованных свойств, возвращается значение `null`.

      ```javascript
      const newPrototype = {};
      const newObject = Object.create(newPrototype);

      console.log(Object.getPrototypeOf(newObject) === newPrototype); // true
      ```

---

## Что произойдёт, если передать строковый тип в метод getPrototype

- id: sudheerj-js-261
- tags: javascript, what-happens-if-i-pass-string-type-for-g
- level: middle

В ES5 будет выброшено исключение TypeError, если параметр obj не является объектом. В ES2015 параметр будет преобразован в `Object`.

      ```javascript
      // ES5
      Object.getPrototypeOf("James"); // TypeError: "James" is not an object
      // ES2015
      Object.getPrototypeOf("James"); // String.prototype
      ```

---

## Как установить прототип одного объекта на другой

- id: sudheerj-js-262
- tags: javascript, how-do-you-set-the-prototype-of-one-obje
- level: middle

Можно использовать метод `Object.setPrototypeOf()`, который устанавливает прототип (т.е. внутреннее свойство `Prototype`) указанного объекта на другой объект или null. Например, если нужно установить прототип объекта square на объект rectangle:

      ```javascript
      Object.setPrototypeOf(Square.prototype, Rectangle.prototype);
      Object.setPrototypeOf({}, null);
      ```

---

## Как проверить, можно ли расширить объект

- id: sudheerj-js-263
- tags: javascript, how-do-you-check-whether-an-object-can-b
- level: middle

Метод `Object.isExtensible()` используется для определения, можно ли расширить объект, т.е. можно ли добавить в него новые свойства.

      ```javascript
      const newObject = {};
      console.log(Object.isExtensible(newObject)); //true
      ```

 **Примечание:** По умолчанию все объекты расширяемы, т.е. в них можно добавлять или изменять новые свойства.

---

## Как запретить расширение объекта

- id: sudheerj-js-264
- tags: javascript, how-do-you-prevent-an-object-from-being-
- level: middle

Метод `Object.preventExtensions()` используется для предотвращения добавления новых свойств к объекту. Другими словами, он запрещает дальнейшее расширение объекта. Рассмотрим использование этого метода:

      ```javascript
      const newObject = {};
      Object.preventExtensions(newObject); // NOT extendable

      try {
        Object.defineProperty(newObject, "newProperty", {
          // Adding new property
          value: 100,
        });
      } catch (e) {
        console.log(e); // TypeError: Cannot define property newProperty, object is not extensible
      }
      ```

---

## Какие различные способы сделать объект нерасширяемым

- id: sudheerj-js-265
- tags: javascript, what-are-the-different-ways-to-make-an-o
- level: junior

Можно пометить объект как нерасширяемый 3 способами:

 1. `Object.preventExtensions`
 2. `Object.seal`
 3. `Object.freeze`

      ```javascript
      var newObject = {};

      Object.preventExtensions(newObject); // Prevent objects are non-extensible
      Object.isExtensible(newObject); // false

      var sealedObject = Object.seal({}); // Sealed objects are non-extensible
      Object.isExtensible(sealedObject); // false

      var frozenObject = Object.freeze({}); // Frozen objects are non-extensible
      Object.isExtensible(frozenObject); // false
      ```

---

## Как определить несколько свойств на объекте

- id: sudheerj-js-266
- tags: javascript, how-do-you-define-multiple-properties-on
- level: middle

Метод `Object.defineProperties()` используется для определения новых или изменения существующих свойств непрямо на объекте и возвращает объект. Определим несколько свойств на пустом объекте:

      ```javascript
      const newObject = {};

      Object.defineProperties(newObject, {
        newProperty1: {
          value: "John",
          writable: true,
        },
        newProperty2: {},
      });
      ```

---

## Что такое MEAN stack

- id: sudheerj-js-267
- tags: javascript, what-is-the-mean-stack
- level: junior

MEAN stack (MongoDB, Express, AngularJS и Node.js) — самый популярный open-source JavaScript технологический стек для создания динамических веб-приложений, где можно написать серверную и клиентскую части веб-проекта полностью в JavaScript.

---

## Что такое обфускация в JavaScript

- id: sudheerj-js-268
- tags: javascript, what-is-obfuscation-in-javascript
- level: junior

Обфускация — преднамеренное создание обфусцированного JavaScript кода (исходного или машинного), который трудно понять людям. Это похоже на шифрование, но машина может понять код и выполнить его.
 Посмотрим на следующую функцию до обфускации:

      ```javascript
      function greeting() {
        console.log("Hello, welcome to JS world");
      }
      ```

 А после обфускации кода он будет выглядеть следующим образом:

      ```javascript
      eval(
        (function (p, a, c, k, e, d) {
          e = function (c) {
            return c;
          };
          if (!"".replace(/^/, String)) {
            while (c--) {
              d[c] = k[c] || c;
            }
            k = [
              function (e) {
                return d[e];
              },
            ];
            e = function () {
              return "\\w+";
            };
            c = 1;
          }
          while (c--) {
            if (k[c]) {
              p = p.replace(new RegExp("\\b" + e(c) + "\\b", "g"), k[c]);
            }
          }
          return p;
        })(
          "2 1(){0.3('4, 7 6 5 8')}",
          9,
          9,
          "console|greeting|function|log|Hello|JS|to|welcome|world".split("|"),
          0,
          {}
        )
      );
      ```

---

## Зачем нужна обфускация

- id: sudheerj-js-269
- tags: javascript, why-do-you-need-obfuscation
- level: junior

Несколько причин для обфускации:

 1. Размер кода будет уменьшен. Таким образом, передача данных между сервером и клиентом будет быстрее.
 2. Скрывает бизнес-логику от внешнего мира и защищает код от других
 3. Реверс-инжиниринг крайне затруднён
 4. Время загрузки будет сокращено

---

## Что такое минификация (Minification)

- id: sudheerj-js-270
- tags: javascript, what-is-minification
- level: junior

Минификация — процесс удаления всех ненужных символов (пустые пробелы удаляются), и переменные переименовываются без изменения функциональности. Это также тип обфускации.

---

## Каковы преимущества минификации

- id: sudheerj-js-271
- tags: javascript, what-are-the-advantages-of-minification
- level: junior

Обычно рекомендуется использовать минификацию для высокого трафика и интенсивных требований к ресурсам. Она уменьшает размеры файлов со следующими преимуществами:

 1. Сокращает время загрузки веб-страницы
 2. Экономит использование полосы пропускания

---

## Какие различия между обфускацией и шифрованием

- id: sudheerj-js-272
- tags: javascript, what-are-the-differences-between-obfusca
- level: junior

Основные различия между обфускацией и шифрованием:

 | Свойство | Обфускация | Шифрование |
 | ------------------ | ----------------------------------------------- | ----------------------------------------------------------------------- |
 | Определение | Изменение формы любых данных в любую другую форму | Изменение формы информации в нечитаемый формат с использованием ключа |
 | Ключ для декодирования | Можно декодировать без ключа | Требуется |
 | Формат целевых данных | Будет преобразован в сложную форму | Преобразован в нечитаемый формат |

---

## Какие общие инструменты используются для минификации

- id: sudheerj-js-273
- tags: javascript, what-are-the-common-tools-used-for-minif
- level: junior

Существует множество онлайн/офлайн инструментов для минификации JavaScript файлов:

 1. Google's Closure Compiler
 2. UglifyJS2
 3. jsmin
 4. javascript-minifier.com/
 5. prettydiff.com

---

## Как выполнить валидацию формы с помощью JavaScript

- id: sudheerj-js-274
- tags: javascript, how-do-you-perform-form-validation-using
- level: middle

JavaScript может использоваться для выполнения валидации HTML формы. Например, если поле формы пустое, функция должна уведомить и вернуть false, чтобы предотвратить отправку формы.
 Выполним вход пользователя в html форме:

      ```html
      <form name="myForm" onsubmit="return validateForm()" method="post">
        User name:
        <input type="text" name="uname" />
        <input type="submit" value="Submit" />
      </form>
      ```

 А валидация при входе пользователя ниже:

      ```javascript
      function validateForm() {
        var x = document.forms["myForm"]["uname"].value;
        if (x == "") {
          alert("The username shouldn't be empty");
          return false;
        }
      }
      ```

---

## Как выполнить валидацию формы без JavaScript

- id: sudheerj-js-275
- tags: javascript, how-do-you-perform-form-validation-witho
- level: middle

Валидацию HTML-формы можно выполнять автоматически без использования JavaScript. Валидация включается применением атрибута `required`, чтобы предотвратить отправку формы при пустом поле ввода.

      ```html
      <form method="post">
        <input type="text" name="uname" required />
        <input type="submit" value="Submit" />
      </form>
      ```

 **Примечание:** Автоматическая валидация формы не работает в Internet Explorer 9 или более ранних версиях.

---

## Какие DOM методы доступны для constraint validation

- id: sudheerj-js-276
- tags: javascript, what-are-the-dom-methods-available-for-c
- level: junior

Следующие DOM методы доступны для constraint validation при невалидном вводе:

 1. `checkValidity()`: возвращает true, если элемент ввода содержит валидные данные.
 2. `setCustomValidity()`: используется для установки свойства `validationMessage` элемента ввода.
 Рассмотрим форму входа пользователя с DOM валидацией

      ```javascript
      function myFunction() {
        var userName = document.getElementById("uname");
        if (!userName.checkValidity()) {
          document.getElementById("message").innerHTML =
            userName.validationMessage;
        } else {
          document.getElementById("message").innerHTML =
            "Entered a valid username";
        }
      }
      ```

---

## Какие доступны DOM свойства constraint validation

- id: sudheerj-js-277
- tags: javascript, what-are-the-available-constraint-valida
- level: junior

Список некоторых доступных DOM свойств constraint validation:

 1. `validity`: предоставляет список булевых свойств, связанных с валидностью элемента ввода.
 2. `validationMessage`: отображает сообщение, когда валидность ложна.
 3. `willValidate`: указывает, будет ли элемент ввода валидирован или нет.

---

## Что такое свойства validity

- id: sudheerj-js-278
- tags: javascript, what-are-the-validity-properties
- level: junior

Свойство validity элемента ввода предоставляет набор свойств, связанных с валидностью данных.

 1. `customError`: возвращает true, если установлено пользовательское сообщение валидности.
 2. `patternMismatch`: возвращает true, если значение элемента не соответствует его атрибуту pattern.
 3. `rangeOverflow`: возвращает true, если значение элемента больше его атрибута max.
 4. `rangeUnderflow`: возвращает true, если значение элемента меньше его атрибута min.
 5. `stepMismatch`: возвращает true, если значение элемента невалидно согласно атрибуту step.
 6. `tooLong`: возвращает true, если значение элемента превышает его атрибут maxLength.
 7. `typeMismatch`: возвращает true, если значение элемента невалидно согласно атрибуту type.
 8. `valueMissing`: возвращает true, если элемент с атрибутом required не имеет значения.
 9. `valid`: возвращает true, если значение элемента валидно.

---

## Пример использования свойства rangeOverflow

- id: sudheerj-js-279
- tags: javascript, give-an-example-usage-of-the-rangeoverfl
- level: middle

Если значение элемента больше его атрибута max, свойство `rangeOverflow` истинно. Например, отправка формы ниже выбрасывает ошибку, если значение больше 100:

      ```html
      <input id="age" type="number" max="100" />
      <button onclick="myOverflowFunction()">OK</button>
      ```

      ```javascript
      function myOverflowFunction() {
        if (document.getElementById("age").validity.rangeOverflow) {
          alert("The mentioned age is not allowed");
        }
      }
      ```

---

## Доступны ли enum в JavaScript

- id: sudheerj-js-280
- tags: javascript, are-enums-available-in-javascript
- level: middle

Нет, JavaScript нативно не поддерживает enum. Но существуют различные виды решений для их имитации, хотя они могут не предоставлять точные эквиваленты. Например, можно использовать freeze или seal на объекте:

      ```javascript
      var DaysEnum = Object.freeze({"monday":1, "tuesday":2, "wednesday":3, ...})
      ```

---

## Что такое enum

- id: sudheerj-js-281
- tags: javascript, what-is-an-enum
- level: junior

Enum — тип, ограничивающий переменные одним значением из предопределённого набора констант. JavaScript не имеет enum, но TypeScript предоставляет встроенную поддержку enum.

      ```javascript
      enum Color {
       RED, GREEN, BLUE
      }
      ```

---

## Как получить список всех свойств объекта

- id: sudheerj-js-282
- tags: javascript, how-do-you-list-all-properties-of-an-obj
- level: middle

Можно использовать метод `Object.getOwnPropertyNames()`, который возвращает массив всех свойств, найденных непрямо в заданном объекте. Посмотрим использование на примере ниже:

      ```javascript
      const newObject = {
        a: 1,
        b: 2,
        c: 3,
      };

      console.log(Object.getOwnPropertyNames(newObject));
      ["a", "b", "c"];
      ```

---

## Как получить дескрипторы свойств объекта

- id: sudheerj-js-283
- tags: javascript, how-do-you-get-property-descriptors-of-a
- level: middle

Можно использовать метод `Object.getOwnPropertyDescriptors()`, который возвращает все собственные дескрипторы свойств заданного объекта. Пример использования этого метода:

      ```javascript
      const newObject = {
        a: 1,
        b: 2,
        c: 3,
      };
      const descriptorsObject = Object.getOwnPropertyDescriptors(newObject);
      console.log(descriptorsObject.a.writable); //true
      console.log(descriptorsObject.a.configurable); //true
      console.log(descriptorsObject.a.enumerable); //true
      console.log(descriptorsObject.a.value); // 1
      ```

---

## Какие атрибуты предоставляет дескриптор свойства

- id: sudheerj-js-284
- tags: javascript, what-are-the-attributes-provided-by-a-pr
- level: junior

Дескриптор свойства — запись со следующими атрибутами:

 1. `value`: значение, связанное со свойством
 2. `writable`: определяет, можно ли изменить значение, связанное со свойством
 3. `configurable`: возвращает true, если тип дескриптора свойства можно изменить и свойство можно удалить из соответствующего объекта
 4. `enumerable`: определяет, появляется ли свойство при перечислении свойств соответствующего объекта
 5. `set`: функция, выступающая сеттером для свойства
 6. `get`: функция, выступающая геттером для свойства

---

## Как расширять классы

- id: sudheerj-js-285
- tags: javascript, how-do-you-extend-classes
- level: middle

Ключевое слово `extends` используется в объявлениях/выражениях класса для создания класса, который является дочерним для другого класса. Может использоваться для подклассирования пользовательских классов, а также встроенных объектов. Синтаксис будет следующим:

      ```javascript
      class ChildClass extends ParentClass { ... }
      ```

 Рассмотрим пример подкласса Square от родительского класса Polygon:

      ```javascript
      class Square extends Rectangle {
        constructor(length) {
          super(length, length);
          this.name = "Square";
        }

        get area() {
          return this.width * this.height;
        }

        set area(value) {
          this.area = value;
        }
      }
      ```

---

## Как изменить URL без перезагрузки страницы

- id: sudheerj-js-286
- tags: javascript, how-do-i-modify-the-url-without-reloadin
- level: middle

Свойство `window.location.href` поможет изменить url, но оно перезагружает страницу. HTML5 ввёл методы `history.pushState()` и `history.replaceState()`, которые позволяют добавлять и изменять записи истории соответственно. Например, можно использовать pushState следующим образом:

      ```javascript
      window.history.pushState("page2", "Title", "/page2.html");
      ```

 Этот механизм используется библиотеками роутинга фреймворков, таких как React и Angular, для имитации поведения многостраничного сайта, хотя они являются только SPA (Single Page Applications).

---

## Как проверить, содержит ли массив определённое значение

- id: sudheerj-js-287
- tags: javascript, how-do-you-check-whether-or-not-an-array
- level: middle

Метод `Array#includes()` используется для определения, содержит ли массив определённое значение среди его элементов, возвращая true или false. Посмотрим пример нахождения элемента (числового и строкового) в массиве.

      ```javascript
      var numericArray = [1, 2, 3, 4];
      console.log(numericArray.includes(3)); // true

      var stringArray = ["green", "yellow", "blue"];
      console.log(stringArray.includes("blue")); //true
      ```

---

## Как сравнить скалярные массивы

- id: sudheerj-js-288
- tags: javascript, how-do-you-compare-scalar-arrays
- level: middle

Можно использовать свойство length и метод every массивов для сравнения двух скалярных (сравниваются напрямую через `===`) массивов. Комбинация этих выражений может дать ожидаемый результат:

      ```javascript
      const arrayFirst = [1, 2, 3, 4, 5];
      const arraySecond = [1, 2, 3, 4, 5];
      console.log(
        arrayFirst.length === arraySecond.length &&
          arrayFirst.every((value, index) => value === arraySecond[index])
      ); // true
      ```

 Если нужно сравнить массивы независимо от порядка, их следует сначала отсортировать:

      ```javascript
      const arrayFirst = [2, 3, 1, 4, 5];
      const arraySecond = [1, 2, 3, 4, 5];
      console.log(
        arrayFirst.length === arraySecond.length &&
          arrayFirst
            .sort()
            .every((value, index) => value === arraySecond[index])
      ); //true
      ```

---

## Как получить значение из GET-параметров

- id: sudheerj-js-289
- tags: javascript, how-to-get-the-value-from-get-parameters
- level: middle

Объект `new URL()` принимает строку url, а свойство `searchParams` этого объекта можно использовать для доступа к GET-параметрам.

      ```javascript
      let urlString = "http://www.some-domain.com/about.html?x=1&y=2&z=3"; //window.location.href
      let url = new URL(urlString);
      let parameterZ = url.searchParams.get("z");
      console.log(parameterZ); // 3
      ```

---

## Как вывести числа с запятыми в качестве разделителей тысяч

- id: sudheerj-js-290
- tags: javascript, how-do-you-print-numbers-with-commas-as-
- level: middle

Можно использовать метод `Number.prototype.toLocaleString()`, который возвращает строку с языково-зависимым представлением, таким как разделитель тысяч, валюта и т.д. этого числа.

      ```javascript
      function convertToThousandFormat(x) {
        return x.toLocaleString(); // 12,345.679
      }

      console.log(convertToThousandFormat(12345.6789));
      ```

---

## В чём разница между Java и JavaScript

- id: sudheerj-js-291
- tags: javascript, what-is-the-difference-between-java-and-
- level: junior

Это совершенно не связанные языки программирования, между ними нет родства. Java — статически типизированный, компилируемый язык, работающий на собственной виртуальной машине. JavaScript — динамически типизированный, интерпретируемый язык, работающий в браузере и в среде Node.js. Основные различия в табличном виде:
 | Свойство | Java | JavaScript |
 |---- | ---- | -----
 | Типизация | Строго типизированный язык | Динамически типизированный язык |
 | Парадигма | Объектно-ориентированное программирование | Программирование на основе прототипов |
 | Область видимости | Блочная | Функциональная; с ES6 также блочная |
 | Параллелизм | На основе потоков | На основе событий |

---

## Поддерживает ли JavaScript пространства имён

- id: sudheerj-js-292
- tags: javascript, does-javascript-support-namespaces
- level: middle

По умолчанию JavaScript не поддерживает пространства имён. Поэтому при создании любого элемента (функции, метода, объекта, переменной) он становится глобальным и загрязняет глобальное пространство имён. Пример определения двух функций без пространства имён:

      ```javascript
      function func1() {
        console.log("This is a first definition");
      }
      function func1() {
        console.log("This is a second definition");
      }
      func1(); // This is a second definition
      ```

 Всегда вызывается второе определение функции. В таких случаях пространства имён решают проблему конфликта имён.

---

## Как объявить пространство имён

- id: sudheerj-js-293
- tags: javascript, how-do-you-declare-a-namespace
- level: middle

Хотя в JavaScript нет встроенных пространств имён, их можно создать с помощью объектов, IIFE (Immediately Invoked Function Expression) или `let`/`const`.

 1. **С помощью литерала объекта:** Оберните переменные и функции в литерал объекта, который выступает пространством имён. Затем обращайтесь к ним через нотацию объекта

         ```javascript
         var namespaceOne = {
             function func1() {
                 console.log("This is a first definition");
             }
         }
         var namespaceTwo = {
               function func1() {
                   console.log("This is a second definition");
               }
           }
         namespaceOne.func1(); // This is a first definition
         namespaceTwo.func1(); // This is a second definition
         ```

 2. **С помощью IIFE (немедленно вызываемого функционального выражения):** Внешняя пара скобок IIFE создаёт локальную область видимости для всего кода внутри и превращает анонимную функцию в функциональное выражение. Благодаря этому одну и ту же функцию можно создать в двух разных функциональных выражениях как пространства имён.

         ```javascript
         (function () {
           function fun1() {
             console.log("This is a first definition");
           }
           fun1();
         })();

         (function () {
           function fun1() {
             console.log("This is a second definition");
           }
           fun1();
         })();
         ```

 3. **С помощью блока и объявления let/const:** В ECMAScript 6 можно использовать блок и объявление `let`, чтобы ограничить область видимости переменной блоком.

         ```javascript
         {
           let myFunction = function fun1() {
             console.log("This is a first definition");
           };
           myFunction();
         }
         //myFunction(): ReferenceError: myFunction is not defined.

         {
           let myFunction = function fun1() {
             console.log("This is a second definition");
           };
           myFunction();
         }
         //myFunction(): ReferenceError: myFunction is not defined.
         ```

---

## Как вызвать JavaScript-код в iframe со страницы-родителя

- id: sudheerj-js-294
- tags: javascript, how-do-you-invoke-javascript-code-in-an-
- level: middle

Сначала к iFrame нужно обратиться через `document.getElementBy` или `window.frames`. После этого свойство `contentWindow` iFrame даёт доступ к targetFunction

      ```javascript
      document.getElementById("targetFrame").contentWindow.targetFunction();
      window.frames[0].frameElement.contentWindow.targetFunction(); // Accessing iframe this way may not work in latest versions chrome and firefox
      ```

---

## Как получить смещение часового пояса объекта Date

- id: sudheerj-js-295
- tags: javascript, how-do-you-get-the-timezone-offset-of-a-
- level: middle

Можно использовать метод `getTimezoneOffset` объекта Date. Этот метод возвращает разницу часового пояса в минутах между текущей локалью (настройками хост-системы) и UTC

      ```javascript
      var offset = new Date().getTimezoneOffset();
      console.log(offset); // -480
      ```

---

## Как динамически загружать CSS и JS файлы

- id: sudheerj-js-296
- tags: javascript, how-do-you-load-css-and-js-files-dynamic
- level: middle

В DOM можно создать элементы link и script и добавить их как дочерние к тегу head. Создадим функцию для добавления скриптов и стилей:

      ```javascript
      function loadAssets(filename, filetype) {
        if (filetype == "css") {
          // External CSS file
          var fileReference = document.createElement("link");
          fileReference.setAttribute("rel", "stylesheet");
          fileReference.setAttribute("type", "text/css");
          fileReference.setAttribute("href", filename);
        } else if (filetype == "js") {
          // External JavaScript file
          var fileReference = document.createElement("script");
          fileReference.setAttribute("type", "text/javascript");
          fileReference.setAttribute("src", filename);
        }
        if (typeof fileReference != "undefined")
          document.getElementsByTagName("head")[0].appendChild(fileReference);
      }
      ```

---

## Какие методы используются для поиска HTML-элементов в DOM

- id: sudheerj-js-297
- tags: javascript, what-are-the-different-methods-to-find-h
- level: junior

Чтобы получить доступ к любому элементу на HTML-странице, нужно начать с объекта document. Затем можно использовать любой из следующих методов:

 1. `document.getElementById(id)`: находит элемент по Id
 2. `document.getElementsByTagName(name)`: находит элементы по имени тега (возвращает node list)
 3. `document.getElementsByClassName(name)`: находит элементы по имени класса (возвращает node list)
 4. `document.querySelector(cssSelector)`: находит элемент по CSS-селектору
 5. `document.querySelectorAll(cssSelector)`: находит все элементы по CSS-селектору (возвращает node list)

---

## Что такое jQuery

- id: sudheerj-js-298
- tags: javascript, what-is-jquery
- level: junior

jQuery — популярная кроссбраузерная JavaScript-библиотека, которая обеспечивает обход DOM, обработку событий, анимации и AJAX-взаимодействия, минимизируя различия между браузерами. Она широко известна философией «Write less, do more». Например, приветственное сообщение при загрузке страницы с jQuery можно показать так:

      ```javascript
      $(document).ready(function () {
        // It selects the document and apply the function on page load
        alert("Welcome to jQuery world");
      });
      ```

 **Примечание:** Скачать можно с официального сайта jQuery или установить через CDN, например Google.

---

## Что такое JavaScript-движок V8

- id: sudheerj-js-299
- tags: javascript, what-is-v8-javascript-engine
- level: junior

V8 — высокопроизводительный движок JavaScript с открытым исходным кодом, используемый браузером Google Chrome, написанный на C++. Также применяется в проекте Node.js. Реализует ECMAScript и WebAssembly и работает в Windows 7 и новее, macOS 10.12+ и Linux на процессорах x64, IA-32, ARM или MIPS.
 **Примечание:** Может работать автономно или встраиваться в любое C++ приложение.

---

## Почему JavaScript называют динамическим языком

- id: sudheerj-js-300
- tags: javascript, why-do-we-call-javascript-as-dynamic-lan
- level: middle

JavaScript — слабо типизированный или динамический язык, потому что переменные в JavaScript не связаны напрямую с конкретным типом значения, и любой переменной можно присвоить или переназначить значения любых типов.

      ```javascript
      let age = 50; // age is a number now
      age = "old"; // age is a string now
      age = true; // age is a boolean
      ```

---

## Что такое оператор void

- id: sudheerj-js-301
- tags: javascript, what-is-a-void-operator
- level: junior

Оператор `void` вычисляет заданное выражение и затем возвращает `undefined` (т.е. без возврата значения). Синтаксис выглядит так:

      ```javascript
      void expression;
      void expression;
      ```

 Покажем сообщение без перенаправления или перезагрузки

      ```javascript
      <a href="javascript:void(alert('Welcome to JS world'))">
        Click here to see a message
      </a>
      ```

 **Примечание:** Этот оператор часто используют для получения примитивного значения undefined через `void(0)`. Также им можно вызывать асинхронные функции, не дожидаясь результата.

---

## Как установить курсор в состояние ожидания

- id: sudheerj-js-302
- tags: javascript, how-to-set-the-cursor-to-wait
- level: middle

В JavaScript курсор можно установить в состояние ожидания через свойство `cursor`. Реализуем это поведение при загрузке страницы с помощью следующей функции.

      ```javascript
      function myFunction() {
        window.document.body.style.cursor = "wait";
      }
      ```

 и эта функция вызывается при загрузке страницы

      ```html
      <body onload="myFunction()"></body>
      ```

---

## Как создать бесконечный цикл

- id: sudheerj-js-303
- tags: javascript, how-do-you-create-an-infinite-loop
- level: middle

Бесконечные циклы можно создать с помощью циклов for и while без использования выражений. Конструкция или синтаксис цикла for — лучший подход с точки зрения ESLint и инструментов оптимизации кода:

      ```javascript
      for (;;) {}
      while (true) {}
      ```

---

## Почему нужно избегать оператора with

- id: sudheerj-js-304
- tags: javascript, why-do-you-need-to-avoid-with-statement
- level: junior

Оператор with в JavaScript задумывался как сокращение для повторяющихся обращений к объектам. Он может уменьшить размер файла, сократив необходимость повторять длинную ссылку на объект, без штрафа по производительности. Пример, где он используется для устранения избыточности при многократном обращении к объекту:

      ```javascript
      a.b.c.greeting = "welcome";
      a.b.c.age = 32;
      ```

 С `with` это превращается в:

      ```javascript
      with (a.b.c) {
        greeting = "welcome";
        age = 32;
      }
      ```

 Но оператор `with` создаёт проблемы с производительностью, поскольку нельзя предсказать, относится ли идентификатор к реальной переменной или к свойству внутри аргумента with.

---

## Каков результат следующих циклов for

- id: sudheerj-js-305
- tags: javascript, what-is-the-output-of-the-following-for-
- level: junior

```
      for (var i = 0; i < 4; i++) {
        // global scope
        setTimeout(() => console.log(i));
      }

      for (let i = 0; i < 4; i++) {
        // block scope
        setTimeout(() => console.log(i));
      }
      ```

 Результат циклов for выше: 4 4 4 4 и 0 1 2 3

 **Пояснение:** Из-за очереди событий/event loop в JavaScript callback-функция `setTimeout` вызывается после выполнения цикла. Поскольку переменная i объявлена с ключевым словом `var`, она становится глобальной, и к моменту вызова `setTimeout` её значение равно 4. Поэтому результат первого цикла — `4 4 4 4`.

 Во втором цикле переменная i объявлена с ключевым словом `let`, поэтому она имеет блочную область видимости и получает новое значение (0, 1, 2, 3) на каждой итерации. Поэтому результат второго цикла — `0 1 2 3`.

---

## Перечислите некоторые возможности ES6

- id: sudheerj-js-306
- tags: javascript, list-down-some-of-the-features-of-es6
- level: middle

Ниже перечислены некоторые новые возможности ES6:

 1. Поддержка констант или неизменяемых переменных
 2. Блочная область видимости для переменных, констант и функций
 3. Стрелочные функции
 4. Параметры по умолчанию
 5. Rest и Spread параметры
 6. Шаблонные литералы
 7. Многострочные строки
 8. Деструктурирующее присваивание
 9. Расширенные литералы объектов
 10. Promises
 11. Классы
 12. Модули

---

## Что такое ES6

- id: sudheerj-js-307
- tags: javascript, what-is-es6
- level: junior

ES6 — шестое издание языка JavaScript, выпущенное в июне 2015 года. Изначально оно называлось ECMAScript 6 (ES6), а позже было переименовано в ECMAScript 2015. Почти все современные браузеры поддерживают ES6, но для старых браузеров существует множество транспайлеров, таких как Babel.js и др.

---

## Можно ли повторно объявлять переменные let и const

- id: sudheerj-js-308
- tags: javascript, can-i-redeclare-let-and-const-variables
- level: middle

Нет, переменные let и const нельзя повторно объявлять. При попытке будет выброшена следующая ошибка:

      ```bash
      Uncaught SyntaxError: Identifier 'someVariable' has already been declared
      ```

 **Пояснение:** Объявление переменной с ключевым словом `var` относится к функциональной области видимости, и переменная обрабатывается так, как будто она объявлена в начале охватывающей области из-за поднятия (hoisting). Поэтому все множественные объявления вносят вклад в одну и ту же поднятую переменную без ошибки. Пример повторного объявления переменных в одной области видимости для var и let/const:

      ```javascript
      var name = "John";
      function myFunc() {
        var name = "Nick";
        var name = "Abraham"; // Re-assigned in the same function block
        alert(name); // Abraham
      }
      myFunc();
      alert(name); // John
      ```

 Множественное объявление с блочной областью видимости вызывает синтаксическую ошибку:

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

Нет, переменная `const` не делает значение неизменяемым. Но она запрещает последующие присваивания (т.е. можно объявить с присваиванием, но нельзя присвоить другое значение позже):

      ```javascript
      const userList = [];
      userList.push("John"); // Can mutate even though it can't re-assign
      console.log(userList); // ['John']
      ```

---

## Что такое параметры по умолчанию

- id: sudheerj-js-310
- tags: javascript, what-are-default-parameters
- level: junior

В ES5 для значений параметров функций по умолчанию приходилось использовать логические операторы ИЛИ. В ES6 параметры функций по умолчанию позволяют инициализировать параметры значениями по умолчанию, если не передано значение или передан undefined. Сравним поведение на примерах,

      ```javascript
      //ES5
      var calculateArea = function (height, width) {
        height = height || 50;
        width = width || 60;

        return width * height;
      };
      console.log(calculateArea()); //300
      ```

 Параметры по умолчанию упрощают инициализацию,

      ```javascript
      //ES6
      var calculateArea = function (height = 50, width = 60) {
        return width * height;
      };

      console.log(calculateArea()); //300
      ```

---

## Что такое шаблонные литералы

- id: sudheerj-js-311
- tags: javascript, what-are-template-literals
- level: junior

Шаблонные литералы (template literals) или шаблонные строки — это строковые литералы с встроенными выражениями. Они заключаются в обратные кавычки (`) вместо двойных или одинарных кавычек.
 В ES6 эта возможность позволяет использовать динамические выражения, как показано ниже,

      ```javascript
      var greeting = `Welcome to JS World, Mr. ${firstName} ${lastName}.`;
      ```

 В ES5 строку нужно разбивать так,

      ```javascript
      var greeting = 'Welcome to JS World, Mr. ' + firstName + ' ' + lastName.`
      ```

 **Примечание:** В шаблонных литералах можно использовать многострочные строки и интерполяцию строк.

---

## Как писать многострочные строки в шаблонных литералах

- id: sudheerj-js-312
- tags: javascript, how-do-you-write-multi-line-strings-in-t
- level: middle

В ES5 для многострочных строк пришлось бы использовать escape-символы перевода строки ('\\n') и конкатенацию (+).

      ```javascript
      console.log("This is string sentence 1\n" + "This is string sentence 2");
      ```

 В ES6 не нужно указывать символы перевода строки,

      ```javascript
      console.log(`This is string sentence
      'This is string sentence 2`);
      ```

---

## Что такое вложенные шаблоны

- id: sudheerj-js-313
- tags: javascript, what-are-nesting-templates
- level: junior

Вложенный шаблон — возможность в синтаксисе шаблонных литералов, позволяющая использовать внутренние обратные кавычки внутри плейсхолдера ${ } в шаблоне. Например, ниже вложенный шаблон отображает иконки в зависимости от прав пользователя, а внешний шаблон проверяет тип платформы,

      ```javascript
      const iconStyles = `icon ${
        isMobilePlatform()
          ? ""
          : `icon-${user.isAuthorized ? "submit" : "disabled"}`
      }`;
      ```

 Этот сценарий можно реализовать и без вложенных шаблонов. Однако вложенные шаблоны компактнее и читабельнее.

      ```javascript
      //Without nesting templates
      const iconStyles = `icon ${
        isMobilePlatform()
          ? ""
          : user.isAuthorized
          ? "icon-submit"
          : "icon-disabled"
      }`;
      ```

---

## Что такое помеченные шаблоны (tagged templates)

- id: sudheerj-js-314
- tags: javascript, what-are-tagged-templates
- level: senior

Помеченные шаблоны — продвинутая форма шаблонов, в которой теги позволяют разбирать шаблонные литералы с помощью функции. Функция-тег принимает первым параметром массив строк, а остальные параметры — выражения. Она также может возвращать изменённые строки на основе параметров. Рассмотрим использование помеченного шаблона для описания навыков IT-специалиста в организации,

      ```javascript
      var user1 = "John";
      var skill1 = "JavaScript";
      var experience1 = 15;

      var user2 = "Kane";
      var skill2 = "JavaScript";
      var experience2 = 5;

      function myInfoTag(strings, userExp, experienceExp, skillExp) {
        var str0 = strings[0]; // "Mr/Ms. "
        var str1 = strings[1]; // " is a/an "
        var str2 = strings[2]; // "in"

        var expertiseStr;
        if (experienceExp > 10) {
          expertiseStr = "expert developer";
        } else if (skillExp > 5 && skillExp <= 10) {
          expertiseStr = "senior developer";
        } else {
          expertiseStr = "junior developer";
        }

        return `${str0}${userExp}${str1}${expertiseStr}${str2}${skillExp}`;
      }

      var output1 = myInfoTag`Mr/Ms. ${user1} is a/an ${experience1} in ${skill1}`;
      var output2 = myInfoTag`Mr/Ms. ${user2} is a/an ${experience2} in ${skill2}`;

      console.log(output1); // Mr/Ms. John is a/an expert developer in JavaScript
      console.log(output2); // Mr/Ms. Kane is a/an junior developer in JavaScript
      ```

---

## Что такое сырые строки (raw strings)

- id: sudheerj-js-315
- tags: javascript, what-are-raw-strings
- level: junior

ES6 предоставляет сырые строки через метод `String.raw()`, который возвращает сырую форму шаблонных строк. Эта возможность позволяет получить строки в том виде, в каком они были введены, без обработки escape-последовательностей. Пример использования:

      ```javascript
      var calculationString = String.raw`The sum of numbers is \n${
        1 + 2 + 3 + 4
      }!`;
      console.log(calculationString); // The sum of numbers is \n10!
      ```

 Без сырых строк последовательность символов перевода строки обрабатывается, и вывод отображается в нескольких строках

      ```javascript
      var calculationString = `The sum of numbers is \n${1 + 2 + 3 + 4}!`;
      console.log(calculationString);
      // The sum of numbers is
      // 10!
      ```

 Также свойство raw доступно у первого аргумента функции-тега

      ```javascript
      function tag(strings) {
        console.log(strings.raw[0]);
      }
      ```

---

## Что такое деструктурирующее присваивание

- id: sudheerj-js-316
- tags: javascript, what-is-destructuring-assignment
- level: junior

Деструктурирующее присваивание — выражение JavaScript, позволяющее извлекать значения из массивов или свойства из объектов в отдельные переменные.
 Получим значения месяцев из массива с помощью деструктурирующего присваивания

      ```javascript
      var [one, two, three] = ["JAN", "FEB", "MARCH"];

      console.log(one); // "JAN"
      console.log(two); // "FEB"
      console.log(three); // "MARCH"
      ```

 а свойства пользователя из объекта можно получить с помощью деструктурирующего присваивания,

      ```javascript
      var { name, age } = { name: "John", age: 32 };

      console.log(name); // John
      console.log(age); // 32
      ```

---

## Каковы значения по умолчанию в деструктурирующем присваивании

- id: sudheerj-js-317
- tags: javascript, what-are-default-values-in-destructuring
- level: junior

Переменной можно присвоить значение по умолчанию, когда извлеённое из массива или объекта значение равно undefined при деструктурирующем присваивании. Это помогает не задавать значения по умолчанию отдельно для каждого присваивания. Примеры для массивов и объектов:

 **Деструктуризация массивов:**

      ```javascript
      var x, y, z;

      [x = 2, y = 4, z = 6] = [10];
      console.log(x); // 10
      console.log(y); // 4
      console.log(z); // 6
      ```

 **Деструктуризация объектов:**

      ```javascript
      var { x = 2, y = 4, z = 6 } = { x: 10 };

      console.log(x); // 10
      console.log(y); // 4
      console.log(z); // 6
      ```

---

## Как поменять переменные местами при деструктурирующем присваивании

- id: sudheerj-js-318
- tags: javascript, how-do-you-swap-variables-in-destructuri
- level: middle

Без деструктурирующего присваивания для обмена двух значений нужна временная переменная. С деструктуризацией значения двух переменных можно поменять местами в одном выражении. Поменяем местами две числовые переменные при деструктуризации массива,

      ```javascript
      var x = 10,
        y = 20;

      [x, y] = [y, x];
      console.log(x); // 20
      console.log(y); // 10
      ```

---

## Что такое расширенные литералы объектов

- id: sudheerj-js-319
- tags: javascript, what-are-enhanced-object-literals
- level: junior

Литералы объектов позволяют быстро создавать объекты со свойствами внутри фигурных скобок. Например, они дают более короткий синтаксис для типичного определения свойств объекта, как показано ниже.

      ```javascript
      //ES6
      var x = 10,
        y = 20;
      obj = { x, y };
      console.log(obj); // {x: 10, y:20}
      //ES5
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

Динамические импорты с синтаксисом функции `import()` позволяют загружать модули по требованию с помощью promises или синтаксиса async/await. Сейчас эта возможность находится в [stage4 proposal](https://github.com/tc39/proposal-dynamic-import). Главное преимущество динамических импортов — уменьшение размера бандлов, объёма ответов запросов и улучшение пользовательского опыта.
 Синтаксис динамических импортов выглядит так,

      ```javascript
      import("./Module").then((Module) => Module.method());
      ```

---

## Каковы сценарии использования динамических импортов

- id: sudheerj-js-321
- tags: javascript, what-are-the-use-cases-for-dynamic-impor
- level: junior

Ниже приведены некоторые сценарии использования динамических импортов вместо статических:

 1. Импорт модуля по требованию или условно. Например, загрузка polyfill в устаревшем браузере

         ```javascript
         if (isLegacyBrowser()) {
             import(···)
             .then(···);
         }
         ```

 2. Вычисление спецификатора модуля во время выполнения. Например, для интернационализации.

         ```javascript
         import(`messages_${getLocale()}.js`).then(···);
         ```

 3. Импорт модуля из обычного скрипта, а не из модуля.

---

## Что такое типизированные массивы

- id: sudheerj-js-322
- tags: javascript, what-are-typed-arrays
- level: junior

Типизированные массивы — объекты, похожие на массивы, из API ECMAScript 6 для работы с двоичными данными. JavaScript предоставляет 12 типов типизированных массивов:

 1. Int8Array: массив 8-битных знаковых целых чисел
 2. Uint8Array: массив 8-битных беззнаковых целых чисел
 3. Uint8ClampedArray: массив 8-битных беззнаковых целых чисел с ограничением 0–255
 4. Int16Array: массив 16-битных знаковых целых чисел
 5. Uint16Array: массив 16-битных беззнаковых целых чисел
 6. Int32Array: массив 32-битных знаковых целых чисел
 7. Uint32Array: массив 32-битных беззнаковых целых чисел
 8. BigInt64Array: массив 64-битных знаковых BigInt
 9. BigUint64Array: массив 64-битных беззнаковых BigInt
 10. Float16Array: массив 16-битных чисел с плавающей точкой
 11. Float32Array: массив 32-битных чисел с плавающей точкой
 12. Float64Array: массив 64-битных чисел с плавающей точкой

 Например, массив 8-битных знаковых целых чисел можно создать так:

      ```javascript
      const a = new Int8Array();
      // You can pre-allocate n bytes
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
 2. Изоляция состояния
 3. Изоляция глобального пространства имён
 4. Хуки компиляции
 5. Вложенная виртуализация

---

## Что такое collation (сопоставление)

- id: sudheerj-js-324
- tags: javascript, what-is-collation
- level: junior

Collation используется для сортировки набора строк и поиска в наборе строк. Параметризуется локалью и учитывает Unicode. Рассмотрим сравнение и сортировку:

 1. **Сравнение:**

      ```javascript
      var list = ["ä", "a", "z"]; // In German,  "ä" sorts with "a" Whereas in Swedish, "ä" sorts after "z"
      var l10nDE = new Intl.Collator("de");
      var l10nSV = new Intl.Collator("sv");
      console.log(l10nDE.compare("ä", "z") === -1); // true
      console.log(l10nSV.compare("ä", "z") === +1); // true
      ```

 2. **Сортировка:**

      ```javascript
      var list = ["ä", "a", "z"]; // In German,  "ä" sorts with "a" Whereas in Swedish, "ä" sorts after "z"
      var l10nDE = new Intl.Collator("de");
      var l10nSV = new Intl.Collator("sv");
      console.log(list.sort(l10nDE.compare)); // [ "a", "ä", "z" ]
      console.log(list.sort(l10nSV.compare)); // [ "a", "z", "ä" ]
      ```

---

## Что такое оператор for...of

- id: sudheerj-js-325
- tags: javascript, what-is-for-of-statement
- level: junior

Оператор for...of создаёт цикл по итерируемым объектам или элементам, таким как встроенные String, Array, объекты, похожие на массивы (например arguments или NodeList), TypedArray, Map, Set и пользовательские итерируемые объекты. Базовое использование for...of для массивов выглядит так:

      ```javascript
      let arrayIterable = [10, 20, 30, 40, 50];

      for (let value of arrayIterable) {
        value++;
        console.log(value); // 11 21 31 41 51
      }
      ```

---

## Каков результат следующего массива со spread-оператором

- id: sudheerj-js-326
- tags: javascript, what-is-the-output-of-below-spread-opera
- level: junior

```
      [..."John Resig"];
      ```

 Результат массива: ['J', 'o', 'h', 'n', ' ', 'R', 'e', 's', 'i', 'g']

 **Пояснение:** Строка — итерируемый тип, и spread-оператор внутри массива сопоставляет каждый символ итерируемого объекта с одним элементом. Поэтому каждый символ строки становится элементом массива.

---

## Безопасен ли PostMessage

- id: sudheerj-js-327
- tags: javascript, is-postmessage-secure
- level: middle

Да, postMessage можно считать достаточно безопасным, если программист/разработчик внимательно проверяет origin и источник входящего сообщения. Но попытка отправить/получить сообщение без проверки источника может привести к cross-site scripting атакам.

---

## Каковы проблемы с target origin postMessage в виде wildcard

- id: sudheerj-js-328
- tags: javascript, what-are-the-problems-with-postmessage-t
- level: junior

Второй аргумент метода postMessage указывает, какому origin разрешено получать сообщение. Если использовать wildcard «*» в качестве аргумента, то любой origin сможет получить сообщение. В этом случае отправитель не может узнать, находится ли целевое окно на целевом origin в момент отправки. Если целевое окно было перенаправлено на другой origin, данные получит другой origin. Это может привести к XSS уязвимостям.

      ```javascript
      targetWindow.postMessage(message, "*");
      ```

---

## Как избежать получения postMessage от злоумышленников

- id: sudheerj-js-329
- tags: javascript, how-do-you-avoid-receiving-postmessages-
- level: middle

Поскольку слушатель принимает любое сообщение, злоумышленник может обмануть приложение, отправив сообщение со своего origin, создавая впечатление, что получатель получил его от реального окна отправителя. Этой проблемы можно избежать, проверяя origin сообщения на стороне получателя через атрибут `message.origin`.

 Например, проверим origin отправителя [http://www.some-sender.com](http://www.some-sender.com) на стороне получателя [www.some-receiver.com](www.some-receiver.com),

      ```javascript
      //Listener on http://www.some-receiver.com/
      window.addEventListener("message", function(message){
          if(/^http://www\.some-sender\.com$/.test(message.origin)){
               console.log('You received the data from valid sender', message.data);
         }
      });
      ```

---

## Можно ли полностью обойтись без postMessage

- id: sudheerj-js-330
- tags: javascript, can-i-avoid-using-postmessages-completel
- level: middle

Полностью (на 100%) обойтись без postMessage нельзя. Даже если ваше приложение не использует postMessage из соображений безопасности, многие сторонние скрипты используют postMessage для связи со сторонними сервисами. Поэтому ваше приложение может использовать postMessage без вашего ведома.

---

## Синхронны ли postMessage

- id: sudheerj-js-331
- tags: javascript, is-postmessages-synchronous
- level: middle

postMessage синхронен в браузере IE8, но асинхронен в IE9 и всех других современных браузерах (т.е. IE9+, Firefox, Chrome, Safari). Из-за этого асинхронного поведения при возврате postMessage используется механизм callback.

---

## К какой парадигме относится JavaScript

- id: sudheerj-js-332
- tags: javascript, what-paradigm-is-javascript
- level: middle

JavaScript — мультипарадигменный язык, поддерживающий императивное/процедурное программирование, объектно-ориентированное программирование и функциональное программирование. JavaScript поддерживает ООП с прототипным наследованием.

---

## В чём разница между внутренним и внешним JavaScript

- id: sudheerj-js-333
- tags: javascript, what-is-the-difference-between-internal-
- level: junior

**Внутренний JavaScript:** исходный код внутри тега script.
 **Внешний JavaScript:** исходный код хранится во внешнем файле (с расширением .js) и подключается через тег.

---

## Быстрее ли JavaScript серверных скриптов

- id: sudheerj-js-334
- tags: javascript, is-javascript-faster-than-server-side-sc
- level: middle

Да, JavaScript быстрее серверных скриптов. Поскольку JavaScript — клиентский скрипт, ему не нужна помощь веб-сервера для вычислений. Поэтому JavaScript всегда быстрее любого серверного скрипта, такого как ASP, PHP и т.д.

---

## Как узнать состояние checkbox

- id: sudheerj-js-335
- tags: javascript, how-do-you-get-the-status-of-a-checkbox
- level: middle

Можно применить свойство `checked` к выбранному checkbox в DOM. Если значение `true`, checkbox отмечен, иначе — нет. Например, к HTML-элементу checkbox ниже можно обратиться через JavaScript так:

      ```html
      <input type="checkbox" id="checkboxname" value="Agree" />
      Agree the conditions
      <br />
      ```

      ```javascript
      console.log(document.getElementById(‘checkboxname’).checked); // true or false
      ```

---

## Для чего нужен оператор двойной тильды

- id: sudheerj-js-336
- tags: javascript, what-is-the-purpose-of-double-tilde-oper
- level: junior

Оператор двойной тильды (~~) известен как двойной побитовый оператор NOT. Этот оператор — чуть более быстрая замена для Math.floor().

---

## Как преобразовать символ в ASCII-код

- id: sudheerj-js-337
- tags: javascript, how-do-you-convert-character-to-ascii-co
- level: middle

Можно использовать метод `String.prototype.charCodeAt()` для преобразования символов строки в ASCII-числа. Например, найдём ASCII-код первой буквы строки 'ABC':

      ```javascript
      "ABC".charCodeAt(0); // returns 65
      ```

 Метод `String.fromCharCode()` преобразует числа в соответствующие ASCII-символы.

      ```javascript
      String.fromCharCode(65, 66, 67); // returns 'ABC'
      ```

---

## Что такое ArrayBuffer

- id: sudheerj-js-338
- tags: javascript, what-is-arraybuffer
- level: junior

Объект ArrayBuffer представляет универсальный буфер сырых двоичных данных фиксированной длины. Создать его можно так:

      ```javascript
      let buffer = new ArrayBuffer(16); // create a buffer of length 16
      alert(buffer.byteLength); // 16
      ```

 Для работы с ArrayBuffer нужно использовать объект «view».

      ```javascript
      //Create a DataView referring to the buffer
      let view = new DataView(buffer);
      ```

---

## Каков результат следующего строкового выражения

- id: sudheerj-js-339
- tags: javascript, what-is-the-output-of-below-string-expre
- level: junior

```
      console.log("Welcome to JS world"[0]);
      ```

 Результат выражения выше — "W".
 **Пояснение:** Нотация с квадратными скобками и конкретным индексом для строки возвращает символ в указанной позиции. Поэтому возвращается символ "W" строки. Поскольку это не поддерживается в IE7 и ниже, может потребоваться метод .charAt() для получения нужного результата.

---

## Для чего нужен объект Error

- id: sudheerj-js-340
- tags: javascript, what-is-the-purpose-of-error-object
- level: junior

Конструктор Error создаёт объект ошибки, экземпляры которого выбрасываются при ошибках времени выполнения. Объект Error также может служить базовым объектом для пользовательских исключений. Синтаксис объекта ошибки выглядит так,

      ```javascript
      new Error([message[, fileName[, lineNumber]]])
      ```

 Пользовательские исключения или ошибки можно выбрасывать через объект Error в блоке try...catch, как показано ниже,

      ```javascript
      try {
        if (withdraw > balance)
          throw new Error("Oops! You don't have enough balance");
      } catch (e) {
        console.log(e.name + ": " + e.message);
      }
      ```

---

## Для чего нужен объект EvalError

- id: sudheerj-js-341
- tags: javascript, what-is-the-purpose-of-evalerror-object
- level: junior

Объект EvalError указывает на ошибку, связанную с глобальной функцией `eval()`. Хотя JavaScript больше не выбрасывает это исключение, объект EvalError сохранён для совместимости. Синтаксис выглядит так,

      ```javascript
      new EvalError([message[, fileName[, lineNumber]]])
      ```

 EvalError можно выбросить в блоке try...catch, как показано ниже:

      ```javascript
      try {
        throw new EvalError('Eval function error', 'someFile.js', 100);
      } catch (e) {
        console.log(e.message, e.name, e.fileName);              // "Eval function error", "EvalError", "someFile.js"
      ```

---

## Какие ошибки возникают при переходе из нестрогого режима в строгий

- id: sudheerj-js-342
- tags: javascript, what-are-the-list-of-cases-error-thrown-
- level: junior

При применении синтаксиса 'use strict'; некоторые из перечисленных ниже случаев выбросят SyntaxError до выполнения скрипта:

 1. При использовании восьмеричного синтаксиса

      ```javascript
      var n = 022;
      ```

 2. При использовании оператора `with`
 3. При использовании оператора delete для имени переменной
 4. При использовании eval или arguments в качестве имени переменной или аргумента функции
 5. При использовании вновь зарезервированных ключевых слов
 6. При объявлении функции в блоке и обращении к ней извне блока

      ```javascript
      if (someCondition) {
        function f() {}
      }
      f(); // ReferenceError: f is not defined
      ```

 Таким образом, ошибки в этих случаях помогают избежать проблем в средах разработки и продакшена.

---

## Есть ли у всех объектов прототипы

- id: sudheerj-js-343
- tags: javascript, do-all-objects-have-prototypes
- level: middle

Нет. У всех объектов есть прототипы, кроме двух исключений:
 * **Object.prototype** сам по себе — базовый объект в цепочке прототипов, **его прототип** — `null`.
 * **Объекты, созданные через** `**Object.create(null)**` — намеренно созданы **без прототипа**, поэтому они не наследуют от `Object.prototype`.

 У всех остальных стандартных объектов прототип есть.

---

## В чём разница между параметром и аргументом

- id: sudheerj-js-344
- tags: javascript, what-is-the-difference-between-a-paramet
- level: junior

Параметр — имя переменной в определении функции, а аргумент — значение, переданное функции при вызове. Поясним на простой функции

      ```javascript
      function myFunction(parameter1, parameter2, parameter3) {
        console.log(arguments[0]); // "argument1"
        console.log(arguments[1]); // "argument2"
        console.log(arguments[2]); // "argument3"
      }
      myFunction("argument1", "argument2", "argument3");
      ```

---

## Для чего нужен метод some в массивах

- id: sudheerj-js-345
- tags: javascript, what-is-the-purpose-of-some-method-in-ar
- level: junior

Метод some() проверяет, проходит ли хотя бы один элемент массива тест, реализованный переданной функцией. Метод возвращает булево значение. Пример проверки наличия нечётных элементов:

      ```javascript
      var array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

      var odd = (element) => element % 2 !== 0;

      console.log(array.some(odd)); // true (the odd element exists)
      ```

---

## Как объединить два или более массивов

- id: sudheerj-js-346
- tags: javascript, how-do-you-combine-two-or-more-arrays
- level: middle

Метод concat() объединяет два или более массивов, возвращая новый массив со всеми элементами. Синтаксис выглядит так,

      ```javascript
      array1.concat(array2, array3, ..., arrayX)
      ```

 Пример объединения массивов овощей и фруктов,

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

Есть два способа копирования объекта:

 **Поверхностное копирование:**
 Поверхностная копия — побитовая копия объекта. Создаётся новый объект с точной копией значений исходного. Если поля объекта — ссылки на другие объекты, копируются только адреса ссылок, то есть только адрес в памяти.

 **Пример**

      ```javascript
      var empDetails = {
        name: "John",
        age: 25,
        expertise: "Software Developer",
      };
      ```

 чтобы создать дубликат

      ```javascript
      var empDetailsShallowCopy = empDetails; //Shallow copying!
      ```

 если изменить значение свойства в дубликате так:

      ```javascript
      empDetailsShallowCopy.name = "Johnson";
      ```

 Это изменит и имя `empDetails`, поскольку у нас поверхностная копия. То есть мы теряем исходные данные.

 **Глубокое копирование:**
 Глубокая копия копирует все поля и создаёт копии динамически выделенной памяти, на которую указывают поля. Глубокое копирование происходит, когда копируется объект вместе с объектами, на которые он ссылается.

 **Пример**

      ```javascript
      var empDetails = {
        name: "John",
        age: 25,
        expertise: "Software Developer",
      };
      ```

 Создадим глубокую копию, перенеся свойства исходного объекта в новую переменную

      ```javascript
      var empDetailsDeepCopy = {
        name: empDetails.name,
        age: empDetails.age,
        expertise: empDetails.expertise,
      };
      ```

 Теперь при изменении `empDetailsDeepCopy.name` изменится только `empDetailsDeepCopy`, а не `empDetails`

---

## Как создать заданное количество копий строки

- id: sudheerj-js-348
- tags: javascript, how-do-you-create-specific-number-of-cop
- level: middle

Метод `repeat()` создаёт и возвращает новую строку, содержащую указанное количество копий строки, для которой он был вызван, объединённых вместе. Этот метод добавлен в спецификацию ECMAScript 2015.
 Пример: повторим строку Hello 4 раза,

      ```javascript
      "Hello".repeat(4); // 'HelloHelloHelloHello'
      ```

---

## Как вернуть все совпадающие строки по регулярному выражению

- id: sudheerj-js-349
- tags: javascript, how-do-you-return-all-matching-strings-a
- level: middle

Метод `matchAll()` возвращает итератор всех результатов сопоставления строки с регулярным выражением. Например, ниже возвращается массив совпадающих строк по регулярному выражению,

      ```javascript
      let regexp = /Hello(\d?)/g;
      let greeting = "Hello1Hello2Hello3";

      let greetingList = [...greeting.matchAll(regexp)];

      console.log(greetingList[0][0]); //Hello1
      console.log(greetingList[1][0]); //Hello2
      console.log(greetingList[2][0]); //Hello3
      ```

---

## Как обрезать пробелы в начале или конце строки

- id: sudheerj-js-350
- tags: javascript, how-do-you-trim-a-string-at-the-beginnin
- level: middle

Метод `trim` прототипа String обрезает пробелы с обеих сторон строки. Если нужно обрезать только в начале или в конце, используйте `trimStart/trimLeft` и `trimEnd/trimRight`. Пример этих методов на приветственном сообщении,

      ```javascript
      var greeting = "   Hello, Goodmorning!   ";

      console.log(greeting); // "   Hello, Goodmorning!   "
      console.log(greeting.trimStart()); // "Hello, Goodmorning!   "
      console.log(greeting.trimLeft()); // "Hello, Goodmorning!   "

      console.log(greeting.trimEnd()); // "   Hello, Goodmorning!"
      console.log(greeting.trimRight()); // "   Hello, Goodmorning!"
      ```

---

## Каков результат следующего console-выражения с унарным оператором

- id: sudheerj-js-351
- tags: javascript, what-is-the-output-of-below-console-stat
- level: junior

Рассмотрим console-выражение с унарным оператором:

      ```javascript
      console.log(+"Hello"); // NaN
      ```

 Результат console.log — NaN. Элемент имеет префикс унарного оператора, и интерпретатор JavaScript пытается преобразовать его в число. Поскольку преобразование не удаётся, значение выражения — NaN.

---

## Использует ли JavaScript миксины

- id: sudheerj-js-352
- tags: javascript, does-javascript-uses-mixins
- level: middle

В JavaScript нет встроенной поддержки миксинов как формальной возможности языка. Однако разработчики часто реализуют миксины различными паттернами для повторного использования кода и композиции.

 Миксин — способ добавить переиспользуемую функциональность из одного или нескольких объектов в класс или другой объект без классического наследования. Он способствует композиции объектов, объединяя поведение или свойства из разных источников в одном месте.

---

## Пример миксина с композицией объектов

- id: sudheerj-js-353
- tags: javascript, mixin-example-using-object-composition
- level: middle

```
      // Define a mixin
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

      // Create a class
      class Person {
        constructor(name) {
          this.name = name;
        }
      }

      // Apply mixins
      Object.assign(Person.prototype, canEat, canWalk, canRead);

      // Use it
      const person = new Person("Sudheer");
      person.eat();  // Output: Eating...
      person.walk(); // Output: Walking...
      person.read(); // Output: Reading...
      ```

---

## Преимущества

- id: sudheerj-js-354
- tags: javascript, benefits
- level: middle

- Избегает глубоких иерархий наследования
 - Поощряет композицию вместо наследования
 - Способствует переиспользуемому и модульному коду
 
 Современный JavaScript предпочитает альтернативы миксинам: композицию, делегирование, функции высшего порядка и миксины классов для переиспользуемого и модульного кода. Библиотеки вроде Lodash предлагают утилиты для композиции объектов, а фреймворки вроде Vue.js — встроенные возможности миксинов для переиспользуемого и модульного кода.

---

## Что такое thunk-функция

- id: sudheerj-js-355
- tags: javascript, what-is-a-thunk-function
- level: junior

Thunk — это функция, откладывающая вычисление значения. Она не принимает аргументов, но возвращает значение при вызове. То есть выполнение откладывается на будущее. Синхронный пример:

      ```javascript
      const add = (x, y) => x + y;

      const thunk = () => add(2, 3);

      thunk(); // 5
      ```

---

## Что такое асинхронные thunk

- id: sudheerj-js-356
- tags: javascript, what-are-asynchronous-thunks
- level: junior

Асинхронные thunk полезны для сетевых запросов. Пример сетевого запроса:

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

 Функция `getData` не вызывается сразу, а только когда данные доступны с API endpoint. Функция setTimeout также используется для асинхронности кода. Хороший пример — библиотека управления состоянием Redux, которая использует асинхронные thunk для отложенной отправки действий (dispatch).

---

## Каков результат следующих вызовов функций

- id: sudheerj-js-357
- tags: javascript, what-is-the-output-of-below-function-cal
- level: junior

**Фрагмент кода:**

      ```javascript
      const circle = {
        radius: 20,
        diameter() {
          return this.radius * 2;
        },
        perimeter: () => 2 * Math.PI * this?.radius,
      };
      ```

      ```javascript
      console.log(circle.diameter());
      console.log(circle.perimeter());
      ```

 **Результат:**

 Результат — 40 и NaN. diameter — обычная функция, а perimeter — стрелочная. Ключевое слово `this` обычной функции (diameter) ссылается на окружающую область — объект circle. А `this` стрелочной функции perimeter ссылается на window. Поскольку у window нет свойства radius, возвращается undefined, и умножение числа на undefined даёт NaN.

---

## Как удалить все переводы строк из строки

- id: sudheerj-js-358
- tags: javascript, how-to-remove-all-line-breaks-from-a-str
- level: middle

Проще всего использовать регулярные выражения для поиска и замены переводов строк. В данном случае используется функция replace со строкой замены — пустой строкой.

      ```javascript
      function remove_linebreaks( var message ) {
          return message.replace( /[\r\n]+/gm, "" );
      }
      ```

 В выражении выше g и m — флаги global и multiline.

---

## В чём разница между reflow и repaint

- id: sudheerj-js-359
- tags: javascript, what-is-the-difference-between-reflow-an
- level: junior

_repaint_ происходит при изменениях, влияющих на видимость элемента, но не на его раскладку. Примеры: outline, visibility или цвет фона. _reflow_ связан с изменениями раскладки части страницы (или всей страницы). Изменение размера окна браузера, шрифта, содержимого (например, ввод текста пользователем), использование JavaScript-методов с вычисляемыми стилями, добавление или удаление элементов из DOM и изменение классов элемента могут вызвать reflow. Reflow элемента вызывает последующий reflow всех дочерних и родительских элементов, а также элементов, следующих за ним в DOM.

---

## Что происходит при отрицании массива

- id: sudheerj-js-360
- tags: javascript, what-happens-with-negating-an-array
- level: middle

Отрицание массива с помощью `!` приводит массив к булевому типу. Поскольку массивы считаются truthy, отрицание вернёт `false`.

      ```javascript
      console.log(![]); // false
      ```

---

## Что произойдёт, если сложить два массива

- id: sudheerj-js-361
- tags: javascript, what-happens-if-we-add-two-arrays
- level: middle

При сложении двух массивов они преобразуются в строки и конкатенируются. Например, результат сложения массивов будет таким:

      ```javascript
      console.log(["a"] + ["b"]); // "ab"
      console.log([] + []); // ""
      console.log(![] + []); // "false", because ![] returns false.
      ```

---

## Что вернёт унарный оператор + для falsy значений

- id: sudheerj-js-362
- tags: javascript, what-is-the-output-of-prepend-additive-o
- level: junior

Если применить унарный оператор + к falsy значениям (null, undefined, NaN, false, ""), они преобразуются в число. Ниже примеры вывода в консоли браузера:

      ```javascript
      console.log(+null); // 0
      console.log(+undefined); // NaN
      console.log(+false); // 0
      console.log(+NaN); // NaN
      console.log(+""); // 0
      ```

---

## Как создать строку «self» с помощью специальных символов

- id: sudheerj-js-363
- tags: javascript, how-do-you-create-self-string-using-spec
- level: middle

Строку «self» можно собрать из символов `[]()!+`. Для этого нужно запомнить следующие правила.

 1. Поскольку массивы — truthy значения, отрицание массива даст false: ![] === false
 2. По правилам приведения типов в JavaScript сложение массивов вызывает toString: [] + [] === ""
 3. Если применить + к массиву, получится false; отрицание даст true, а преобразование результата — значение '1': +(!(+[])) === 1

 Применяя эти правила, можно вывести следующие условия

      ```javascript
      (![] + [] === "false" + !+[]) === 1;
      ```

 Теперь шаблон символов можно создать так:

      ```javascript
            s               e               l               f
       ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^

       (![] + [])[3] + (![] + [])[4] + (![] + [])[2] + (![] + [])[0]
       ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^
      (![] + [])[+!+[]+!+[]+!+[]] +
      (![] + [])[+!+[]+!+[]+!+[]+!+[]] +
      (![] + [])[+!+[]+!+[]] +
      (![] + [])[+[]]
      ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
      (![]+[])[+!+[]+!+[]+!+[]]+(![]+[])[+!+[]+!+[]+!+[]+!+[]]+(![]+[])[+!+[]+!+[]]+(![]+[])[+[]]
      ```

---

## Как удалить falsy значения из массива

- id: sudheerj-js-364
- tags: javascript, how-do-you-remove-falsy-values-from-an-a
- level: middle

Можно применить метод filter к массиву, передав Boolean в качестве параметра. Так удаляются все falsy значения (0, undefined, null, false и "") из массива.

      ```javascript
      const myArray = [false, null, 1, 5, undefined];
      myArray.filter(Boolean); // [1, 5] // is same as myArray.filter(x => x);
      ```

---

## Как получить уникальные значения массива

- id: sudheerj-js-365
- tags: javascript, how-do-you-get-unique-values-of-an-array
- level: middle

Уникальные значения массива можно получить с помощью `Set` и rest expression/spread(...) синтаксиса.

      ```javascript
      console.log([...new Set([1, 2, 4, 4, 3])]); // [1, 2, 4, 3]
      ```

---

## Что такое псевдонимы при деструктуризации

- id: sudheerj-js-366
- tags: javascript, what-is-destructuring-aliases
- level: junior

Иногда нужно, чтобы деструктурированная переменная имела другое имя, чем свойство объекта. В этом случае используется `: newName` для задания имени переменной. Этот процесс называется псевдонимами при деструктуризации.

      ```javascript
      const obj = { x: 1 };
      // Grabs obj.x as { otherName }
      const { x: otherName } = obj;
      ```

---

## Как преобразовать значения массива без метода map

- id: sudheerj-js-367
- tags: javascript, how-do-you-map-the-array-values-without-
- level: middle

Значения массива можно преобразовать без метода `map`, используя метод `from` у Array. Например, получим названия столиц из массива стран:

      ```javascript
      const countries = [
        { name: "India", capital: "Delhi" },
        { name: "US", capital: "Washington" },
        { name: "Russia", capital: "Moscow" },
        { name: "Singapore", capital: "Singapore" },
        { name: "China", capital: "Beijing" },
        { name: "France", capital: "Paris" },
      ];

      const cityNames = Array.from(countries, ({ capital }) => capital);
      console.log(cityNames); // ['Delhi, 'Washington', 'Moscow', 'Singapore', 'Beijing', 'Paris']
      ```

---

## Как очистить массив

- id: sudheerj-js-368
- tags: javascript, how-do-you-empty-an-array
- level: middle

Массив можно быстро очистить, установив его length в ноль.

      ```javascript
      let cities = ["Singapore", "Delhi", "London"];
      cities.length = 0; // cities becomes []
      ```

---

## Как округлить число до определённого количества десятичных знаков

- id: sudheerj-js-369
- tags: javascript, how-do-you-round-numbers-to-certain-deci
- level: middle

Числа можно округлить до нужного количества десятичных знаков с помощью метода `toFixed` в нативном JavaScript.

      ```javascript
      let pie = 3.141592653;
      pie = pie.toFixed(3); // 3.142
      ```

---

## Как проще всего преобразовать массив в объект

- id: sudheerj-js-370
- tags: javascript, what-is-the-easiest-way-to-convert-an-ar
- level: junior

Массив можно преобразовать в объект с теми же данными с помощью оператора spread(...).

      ```javascript
      var fruits = ["banana", "apple", "orange", "watermelon"];
      var fruitsObject = { ...fruits };
      console.log(fruitsObject); // {0: "banana", 1: "apple", 2: "orange", 3: "watermelon"}
      ```

---

## Как создать массив с заданными данными

- id: sudheerj-js-371
- tags: javascript, how-do-you-create-an-array-with-some-dat
- level: middle

Массив с заданными данными или с одинаковыми значениями можно создать с помощью метода `fill`.

      ```javascript
      var newArray = new Array(5).fill("0");
      console.log(newArray); // ["0", "0", "0", "0", "0"]
      ```

---

## Какие плейсхолдеры доступны в объекте console

- id: sudheerj-js-372
- tags: javascript, what-are-the-placeholders-from-console-o
- level: junior

Ниже перечислены плейсхолдеры, доступные в объекте console:

 1. %o — принимает объект,
 2. %s — принимает строку,
 3. %d — используется для десятичного или целого числа
 Эти плейсхолдеры можно использовать в console.log так:

      ```javascript
      const user = { name: "John", id: 1, city: "Delhi" };
      console.log(
        "Hello %s, your details %o are available in the object form",
        "John",
        user
      ); // Hello John, your details {name: "John", id: 1, city: "Delhi"} are available in object
      ```

---

## Можно ли добавить CSS к сообщениям в console

- id: sudheerj-js-373
- tags: javascript, is-it-possible-to-add-css-to-console-mes
- level: middle

Да, к сообщениям в console можно применять CSS-стили, аналогично HTML-тексту на веб-странице.

      ```javascript
      console.log(
        "%c The text has blue color, with large font and red background",
        "color: blue; font-size: x-large; background: red"
      );
      ```

 Текст будет отображаться так:
 ![Screenshot](images/console-css.png)

 **Примечание:** К сообщениям в console можно применить любые CSS-стили.

---

## Для чего нужен метод dir объекта console

- id: sudheerj-js-374
- tags: javascript, what-is-the-purpose-of-dir-method-of-con
- level: junior

`console.dir()` используется для отображения интерактивного списка свойств указанного JavaScript-объекта в формате JSON.

      ```javascript
      const user = { name: "John", id: 1, city: "Delhi" };
      console.dir(user);
      ```

 Объект user отображается в JSON-представлении
 ![Screenshot](images/console-dir.png)

---

## Можно ли отлаживать HTML-элементы в console

- id: sudheerj-js-375
- tags: javascript, is-it-possible-to-debug-html-elements-in
- level: middle

Да, HTML-элементы можно получить и отлаживать в console так же, как при инспектировании элементов.

      ```javascript
      const element = document.getElementsByTagName("body")[0];
      console.log(element);
      ```

 В консоль выводится HTML-элемент,

 ![Screenshot](images/console-html.png)

---

## Как вывести данные в табличном формате с помощью объекта console

- id: sudheerj-js-376
- tags: javascript, how-do-you-display-data-in-a-tabular-for
- level: middle

`console.table()` используется для вывода данных в консоль в табличном формате, чтобы визуализировать сложные массивы или объекты.

      ```js
      const users = [
        { name: "John", id: 1, city: "Delhi" },
        { name: "Max", id: 2, city: "London" },
        { name: "Rod", id: 3, city: "Paris" },
      ];
      console.table(users);
      ```

 Данные визуализируются в виде таблицы,

 ![Screenshot](images/console-table.png)
 **Примечание:** `console.table()` не поддерживается в IE.

---

## Как проверить, что аргумент является числом

- id: sudheerj-js-377
- tags: javascript, how-do-you-verify-that-an-argument-is-a-
- level: middle

Комбинация методов isNaN и isFinite используется для проверки, является ли аргумент числом.

      ```javascript
      function isNumber(n) {
        return !isNaN(parseFloat(n)) && isFinite(n);
      }
      ```

---

## Как создать кнопку «Копировать в буфер обмена»

- id: sudheerj-js-378
- tags: javascript, how-do-you-create-copy-to-clipboard-butt
- level: middle

Нужно выделить содержимое input-элемента (методом `.select()`) и выполнить команду копирования через execCommand (т. е. `execCommand('copy')`). Также можно выполнять другие системные команды, например cut и paste.

      ```javascript
      document.querySelector("#copy-button").onclick = function () {
        // Select the content
        document.querySelector("#copy-input").select();
        // Copy to the clipboard
        document.execCommand("copy");
      };
      ```

---

## Как быстро получить timestamp

- id: sudheerj-js-379
- tags: javascript, what-is-the-shortcut-to-get-timestamp
- level: junior

Текущий timestamp можно получить через `new Date().getTime()`. Есть и альтернативный короткий способ.

      ```javascript
      console.log(+new Date());
      console.log(Date.now());
      ```

---

## Как «сплющить» многомерные массивы

- id: sudheerj-js-380
- tags: javascript, how-do-you-flattening-multi-dimensional-
- level: middle

Двумерные массивы легко «сплющить» с помощью оператора Spread.

      ```javascript
      const biDimensionalArr = [11, [22, 33], [44, 55], [66, 77], 88, 99];
      const flattenArr = [].concat(...biDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
      ```

 Для многомерных массивов можно использовать рекурсивные вызовы,

      ```javascript
      function flattenMultiArray(arr) {
        const flattened = [].concat(...arr);
        return flattened.some((item) => Array.isArray(item))
          ? flattenMultiArray(flattened)
          : flattened;
      }
      const multiDimensionalArr = [
        11,
        [22, 33],
        [44, [55, 66, [77, [88]], 99]],
      ];
      const flatArr = flattenMultiArray(multiDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
      ```

 Также можно использовать метод `flat` у Array.

      ```javascript
      const arr = [1, [2, 3], 4, 5, [6, 7]];
      const fllattenArr = arr.flat(); // [1, 2, 3, 4, 5, 6, 7]

      // And for multiDimensional arrays
      const multiDimensionalArr = [
        11,
        [22, 33],
        [44, [55, 66, [77, [88]], 99]],
      ];
      const oneStepFlat = multiDimensionalArr.flat(1); // [11, 22, 33, 44, [55, 66, [77, [88]], 99]]
      const towStep = multiDimensionalArr.flat(2); // [11, 22, 33, 44, 55, 66, [77, [88]], 99]
      const fullyFlatArray = multiDimensionalArr.flat(Infinity); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
      ```

---

## Как проще всего проверить несколько условий

- id: sudheerj-js-381
- tags: javascript, what-is-the-easiest-multi-condition-chec
- level: junior

Вместо проверки каждого значения отдельным условием можно использовать `indexOf` для сравнения входного значения с несколькими вариантами.

      ```javascript
      // Verbose approach
      if (
        input === "first" ||
        input === 1 ||
        input === "second" ||
        input === 2
      ) {
        someFunction();
      }
      // Shortcut
      if (["first", 1, "second", 2].indexOf(input) !== -1) {
        someFunction();
      }
      ```

---

## Как перехватить кнопку «Назад» в браузере

- id: sudheerj-js-382
- tags: javascript, how-do-you-capture-browser-back-button
- level: middle

Событие `beforeunload` срабатывает, когда окно, документ и его ресурсы вот-вот будут выгружены. Оно помогает предупредить пользователя о потере текущих данных и обнаружить нажатие кнопки «Назад».

      ```javascript
      window.addEventListener("beforeunload", () => {
        console.log("Clicked browser back button");
      });
      ```

 Также можно использовать событие `popstate` для обнаружения кнопки «Назад».
 **Примечание:** Запись в history активируется методом `history.pushState`.

      ```javascript
      window.addEventListener("popstate", () => {
        console.log("Clicked browser back button");
        box.style.backgroundColor = "white";
      });

      const box = document.getElementById("div");

      box.addEventListener("click", () => {
        box.style.backgroundColor = "blue";
        window.history.pushState({}, null, null);
      });
      ```

 В приведённом коде при клике на элемент box его фон становится синим, а при нажатии кнопки «Назад» в браузере — белым через обработчик события `popstate`. Свойство `state` у `popstate` содержит копию state object записи history.

---

## Как отключить правый клик на веб-странице

- id: sudheerj-js-383
- tags: javascript, how-do-you-disable-right-click-in-the-we
- level: middle

Правый клик на странице можно отключить, вернув false из атрибута `oncontextmenu` на элементе body.

     ```html
     <body oncontextmenu="return false;"></body>
     ```

---

## Что такое wrapper objects

- id: sudheerj-js-384
- tags: javascript, what-are-wrapper-objects
- level: junior

Примитивные значения вроде string, number и boolean не имеют свойств и методов, но временно преобразуются (приводятся) к объекту (wrapper object), когда вы пытаетесь выполнить с ними операции. Например, если вызвать toUpperCase() у примитивной строки, ошибки не будет — вернётся строка в верхнем регистре.

     ```javascript
     let name = "john";

     console.log(name.toUpperCase()); // Behind the scenes treated as console.log(new String(name).toUpperCase());
     ```

 То есть у каждого примитива, кроме null и undefined, есть wrapper objects: String, Number, Boolean, Symbol и BigInt.

---

## Что такое AJAX

- id: sudheerj-js-385
- tags: javascript, what-is-ajax
- level: junior

AJAX (Asynchronous JavaScript and XML) — набор связанных технологий (HTML, CSS, JavaScript, XMLHttpRequest API и др.), используемых для асинхронного отображения данных. То есть можно отправлять данные на сервер и получать их без перезагрузки веб-страницы.

---

## Какие способы работы с асинхронным кодом существуют

- id: sudheerj-js-386
- tags: javascript, what-are-the-different-ways-to-deal-with
- level: junior

Ниже перечислены различные способы работы с асинхронным кодом.

 1. Callbacks
 2. Promises
 3. Async/await
 4. Сторонние библиотеки, например async.js, bluebird и др.

---

## Как отменить fetch-запрос

- id: sudheerj-js-387
- tags: javascript, how-to-cancel-a-fetch-request
- level: middle

До недавнего времени у нативных promises не было прямого способа отменить fetch-запрос. Но новый `AbortController` из спецификации JavaScript позволяет использовать signal для отмены одного или нескольких fetch-вызовов.
 Базовый порядок отмены fetch-запроса такой:

 1. Создать экземпляр `AbortController`
 2. Получить свойство signal экземпляра и передать signal в опции fetch как signal
 3. Вызвать свойство abort у AbortController, чтобы отменить все fetch с этим signal
 Например, передача одного и того же signal в несколько fetch-вызовов отменит все запросы с этим signal,

     ```javascript
     const controller = new AbortController();
     const { signal } = controller;

     fetch("http://localhost:8000", { signal })
       .then((response) => {
         console.log(`Request 1 is complete!`);
       })
       .catch((e) => {
         if (e.name === "AbortError") {
           // We know it's been canceled!
         }
       });

     fetch("http://localhost:8000", { signal })
       .then((response) => {
         console.log(`Request 2 is complete!`);
       })
       .catch((e) => {
         if (e.name === "AbortError") {
           // We know it's been canceled!
         }
       });

     // Wait 2 seconds to abort both requests
     setTimeout(() => controller.abort(), 2000);
     ```

---

## Что такое Web Speech API

- id: sudheerj-js-388
- tags: javascript, what-is-web-speech-api
- level: junior

Web Speech API позволяет современным браузерам распознавать и синтезировать речь (т. е. преобразовывать голосовые данные для веб-приложений). Этот API был представлен сообществом W3C в 2012 году. Он состоит из двух основных частей:

 1. **SpeechRecognition (асинхронное распознавание речи или Speech-to-Text):** предоставляет возможность распознавать голосовой контекст из аудиовхода и реагировать соответственно. Доступ реализуется через интерфейс `SpeechRecognition`.
 Пример ниже показывает, как с помощью этого API получить текст из речи,

     ```javascript
     window.SpeechRecognition =
       window.webkitSpeechRecognition || window.SpeechRecognition; // webkitSpeechRecognition for Chrome and SpeechRecognition for FF
     const recognition = new window.SpeechRecognition();
     recognition.onresult = (event) => {
       // SpeechRecognitionEvent type
       const speechToText = event.results[0][0].transcript;
       console.log(speechToText);
     };
     recognition.start();
     ```

 В этом API браузер запросит разрешение на использование микрофона

 2. **SpeechSynthesis (Text-to-Speech):** предоставляет возможность синтезировать речь из текста. Доступ реализуется через интерфейс `SpeechSynthesis`.
 Например, код ниже используется для получения голоса/речи из текста,

     ```javascript
     if ("speechSynthesis" in window) {
       var speech = new SpeechSynthesisUtterance("Hello World!");
       speech.lang = "en-US";
       window.speechSynthesis.speak(speech);
     }
     ```

 The above examples can be tested on chrome(33+) browser's developer console.
 **Note:** This API is still a working draft and only available in Chrome and Firefox browsers(ofcourse Chrome only implemented the specification)

---

## Что такое минимальное ограничение timeout (throttling)

- id: sudheerj-js-389
- tags: javascript, what-is-minimum-timeout-throttling
- level: junior

И в браузере, и в Node.js среды JavaScript применяют минимальную задержку больше 0 мс. Это значит, что даже при установке задержки 0 мс выполнение не произойдёт мгновенно.
 **Браузеры:** минимальная задержка составляет 4 мс. Это ограничение срабатывает, когда последовательные вызовы инициируются из-за вложенности callback (определённой глубины) или после определённого числа последовательных интервалов.
 Примечание: в старых браузерах минимальная задержка была 10 мс.
 **Node.js:** минимальная задержка составляет 1 мс. Ограничение срабатывает, когда задержка больше 2147483647 или меньше 1.
 Лучший пример для объяснения такого поведения throttling — порядок вывода в следующем фрагменте кода.

     ```javascript
     function runMeFirst() {
       console.log("My script is initialized");
     }
     setTimeout(runMeFirst, 0);
     console.log("Script loaded");
     ```

 и вывод будет таким

     ```cmd
     Script loaded
     My script is initialized
     ```

 Если не использовать `setTimeout`, порядок логов будет последовательным.

     ```javascript
     function runMeFirst() {
       console.log("My script is initialized");
     }
     runMeFirst();
     console.log("Script loaded");
     ```

 и вывод такой:

     ```cmd
     My script is initialized
     Script loaded
     ```

---

## Как реализовать zero timeout в современных браузерах

- id: sudheerj-js-390
- tags: javascript, how-do-you-implement-zero-timeout-in-mod
- level: middle

Из-за минимальной задержки больше 0 мс нельзя использовать setTimeout(fn, 0) для немедленного выполнения кода. Но можно использовать window.postMessage() для такого поведения.

---

## Что такое tasks в event loop

- id: sudheerj-js-391
- tags: javascript, what-are-tasks-in-event-loop
- level: senior

Task — любой JavaScript-код/программа, запланированная к выполнению стандартными механизмами: запуск программы, callback события, срабатывание interval или timeout. Все такие задачи помещаются в task queue.
 Ниже перечислены случаи добавления задач в task queue:

 1. При выполнении новой JavaScript-программы напрямую из console или через элемент ` ` задача добавляется в task queue.
 2. При срабатывании события callback события добавляется в task queue
 3. При срабатывании setTimeout или setInterval соответствующий callback добавляется в task queue

---

## Что такое microtask

- id: sudheerj-js-392
- tags: javascript, what-is-microtask
- level: senior

Microtask — тип JavaScript callback, запланированный к выполнению сразу после текущего скрипта и до следующего тика event loop. Microtasks выполняются после завершения текущей task и до запуска новых tasks (macrotasks). Это обеспечивает быстрый и предсказуемый цикл обновлений.

 Распространённые источники microtasks в microtask queue:

 1. **Promises:**
 При resolve или reject Promise callback `.then()`, `.catch()` и `.finally()` помещаются в microtask queue.

        ```javascript
        Promise.resolve().then(() => {
         console.log('Microtask from a Promise');
        });
        ```

 2. **queueMicrotask():**
 
 Метод, который явно планирует выполнение функции в microtask queue.

         ```javascript
          queueMicrotask(() => {
             console.log('Microtask from  queueMicrotask');
           });
         ```

 3. **MutationObserver callbacks:**

 Отслеживает изменения в DOM и вызывает callback как microtask.

         ```javascript
            const observer = new MutationObserver(() => {
              console.log('Microtask from MutationObserver');
            })
            observer.observe(document.body, {childList: true});
         ```

 4. **await:** 
 Await внутри использует Promises, поэтому код после `await` планируется как microtask.

         ```javascript
          async function asyncFunction() {
            await null;
            console.log('Microtask from Await'); // Schedule this code as microtask
          }
         ```
 **Примечание:** Все эти microtasks обрабатываются в одном проходе event loop.

---

## Какие бывают event loops

- id: sudheerj-js-393
- tags: javascript, what-are-different-event-loops
- level: senior

В JavaScript есть несколько event loops в зависимости от контекста приложения. Наиболее распространённые:

 1. Browser Event Loop
 2. Node.js Event Loop

- Browser Event Loop: Используется в клиентских JavaScript-приложениях и обрабатывает события в среде браузера: взаимодействие пользователя (клики, нажатия клавиш и т.д.), HTTP-запросы и другие асинхронные действия.

- Node.js Event Loop: Используется в серверных JavaScript-приложениях и обрабатывает события в среде Node.js: файловый I/O, сетевой I/O и другие асинхронные действия.

---

## Для чего нужен queueMicrotask

- id: sudheerj-js-394
- tags: javascript, what-is-the-purpose-of-queuemicrotask
- level: senior

Функция `queueMicrotask` планирует microtask — функцию, которая выполнится асинхронно в microtask queue. `queueMicrotask` гарантирует выполнение функции после завершения текущей task, но до рендеринга браузером и обработки пользовательских событий.

 Пример:

     ```javascript
     console.log("Start"); //1

     queueMicrotask(() => {
       console.log("Inside microtask"); // 3
     });

     console.log("End"); //2
     ```

 С помощью queueMicrotask можно выполнить задачи или callback как можно раньше в event loop JavaScript — это полезно для работы, которую нужно сделать асинхронно, но с более высоким приоритетом, чем обычные callback `setTimeout` или `setInterval`.

---

## Как использовать JavaScript-библиотеки в TypeScript-файле

- id: sudheerj-js-395
- tags: javascript, how-do-you-use-javascript-libraries-in-t
- level: middle

Известно, что не у всех JavaScript-библиотек или фреймворков есть TypeScript declaration files. Но если всё же нужно использовать библиотеки или фреймворки в TypeScript-файлах без ошибок компиляции, единственное решение — ключевое слово `declare` вместе с объявлением переменной. Например, допустим, есть библиотека `customLibrary` без TypeScript declaration и namespace `customLibrary` в глобальном namespace. Её можно использовать в TypeScript-коде так:

     ```javascript
     declare var customLibrary;
     ```

 Во время выполнения TypeScript предоставит переменной `customLibrary` тип `any`. Другая альтернатива без ключевого слова declare:

     ```javascript
     var customLibrary: any;
     ```

---

## В чём разница между promises и observables

- id: sudheerj-js-396
- tags: javascript, what-are-the-differences-between-promise
- level: senior

Основные различия в табличном виде

 | Promises | Observables |
 | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
 | Выдают только одно значение за раз | Выдают несколько значений за период времени (поток значений от 0 до множества) |
 | Eager по природе; вызываются сразу | Lazy по природе; требуют подписки для запуска |
 | Promise всегда асинхронен, даже при немедленном resolve | Observable может быть синхронным или асинхронным |
 | Не предоставляют операторов | Предоставляют операторы: map, forEach, filter, reduce, retry, retryWhen и др. |
 | Нельзя отменить | Отменяются методом unsubscribe() |

---

## Что такое heap

- id: sudheerj-js-397
- tags: javascript, what-is-heap
- level: junior

Heap (или memory heap) — область памяти, где хранятся объекты при объявлении переменных. Именно здесь происходят все операции выделения и освобождения памяти. Heap и call stack — два контейнера JS runtime.
 Когда runtime встречает в коде объявления переменных и функций, он сохраняет их в heap.

 ![Screenshot](images/heap.png)

---

## Что такое event table

- id: sudheerj-js-398
- tags: javascript, what-is-an-event-table
- level: junior

Event Table — структура данных, которая хранит и отслеживает все события, выполняемые асинхронно: например, по истечении интервала времени или после завершения API-запросов. То есть при вызове `setTimeout` или асинхронной операции событие добавляется в Event Table.
 Сама по себе она не выполняет функции. Основная цель event table — отслеживать события и передавать их в Event Queue, как показано на диаграмме ниже.

 ![Screenshot](images/event-table.png)

---

## Что такое microTask queue

- id: sudheerj-js-399
- tags: javascript, what-is-a-microtask-queue
- level: senior

Microtask Queue — новая очередь, в которой обрабатываются все задачи, инициированные promise objects, до callback queue.
 Microtasks обрабатываются до следующего рендеринга и отрисовки. Но если microtasks выполняются долго, это ухудшает визуальное отображение.

---

## В чём разница между shim и polyfill

- id: sudheerj-js-400
- tags: javascript, what-is-the-difference-between-shim-and-
- level: senior

Shim — библиотека, которая приносит новый API в старую среду, используя только средства этой среды. Она не обязательно ограничена веб-приложением. Например, es5-shim.js эмулирует возможности ES5 в старых браузерах (в основном до IE9).
 Polyfill — фрагмент кода (или плагин), который предоставляет технологию, которую разработчик ожидает от браузера нативно.
 Проще говоря, polyfill — это shim для browser API.

---

## Как определить, является ли значение примитивным или нет

- id: sudheerj-js-401
- tags: javascript, how-do-you-detect-primitive-or-non-primi
- level: middle

В JavaScript к примитивным типам относятся boolean, string, number, BigInt, null, Symbol и undefined. К непримитивным — объекты. Их можно легко различить следующей функцией:

     ```javascript
     var myPrimitive = 30;
     var myNonPrimitive = {};
     function isPrimitive(val) {
       return Object(val) !== val;
     }

     isPrimitive(myPrimitive);
     isPrimitive(myNonPrimitive);
     ```

 Если значение примитивное, конструктор Object создаёт новый wrapper object. Если значение непримитивное (объект), конструктор Object вернёт тот же объект.

---

## Что такое Babel

- id: sudheerj-js-402
- tags: javascript, what-is-babel
- level: junior

Babel — JavaScript-транспайлер для преобразования кода ECMAScript 2015+ в обратно совместимую версию JavaScript для текущих и старых браузеров или сред. Ниже перечислены некоторые основные возможности:

 1. Трансформация синтаксиса
 2. Polyfill для возможностей, отсутствующих в целевой среде (с помощью @babel/polyfill)
 3. Трансформации исходного кода (codemods)

---

## Является ли Node.js полностью однопоточным

- id: sudheerj-js-403
- tags: javascript, is-node-js-completely-single-threaded
- level: middle

Node — однопоточный, но некоторые функции стандартной библиотеки Node.js (например, функции модуля fs) не однопоточные. То есть их логика выполняется вне единственного потока Node.js для повышения скорости и производительности программы.

---

## Какие типичные сценарии использования observables

- id: sudheerj-js-404
- tags: javascript, what-are-the-common-use-cases-of-observa
- level: senior

Наиболее распространённые сценарии использования observables: WebSocket с push-уведомлениями, изменения пользовательского ввода, повторяющиеся интервалы и т. д.

---

## Что такое RxJS

- id: sudheerj-js-405
- tags: javascript, what-is-rxjs
- level: senior

RxJS (Reactive Extensions for JavaScript) — библиотека для реактивного программирования на observables, упрощающая композицию асинхронного или callback-based кода. Также предоставляет утилиты для создания observables и работы с ними.

---

## В чём разница между Function constructor и function declaration

- id: sudheerj-js-406
- tags: javascript, what-is-the-difference-between-function-
- level: junior

Функции, созданные через `Function constructor`, не создают замыкания на контекст создания, а всегда создаются в глобальной области видимости. То есть функция может обращаться только к своим локальным переменным и переменным глобальной области. Function declaration может обращаться и к переменным внешних функций (замыкания).

 Разницу покажем на примере:

 **Function Constructor:**

     ```javascript
     var a = 100;
     function createFunction() {
       var a = 200;
       return new Function("return a;");
     }
     console.log(createFunction()()); // 100
     ```

 **Function declaration:**

     ```javascript
     var a = 100;
     function createFunction() {
       var a = 200;
       return function func() {
         return a;
       };
     }
     console.log(createFunction()()); // 200
     ```

---

## Что такое short-circuit condition

- id: sudheerj-js-407
- tags: javascript, what-is-a-short-circuit-condition
- level: junior

Short-circuit conditions — сжатый способ записи простых if. Покажем на примере. Если нужно войти на портал при условии аутентификации, выражение будет таким:

     ```javascript
     if (authenticate) {
       loginToPorta();
     }
     ```

 Поскольку логические операторы JavaScript вычисляются слева направо, выражение выше можно упростить с помощью логического оператора &&

     ```javascript
     authenticate && loginToPorta();
     ```

---

## Как проще всего изменить размер массива

- id: sudheerj-js-408
- tags: javascript, what-is-the-easiest-way-to-resize-an-arr
- level: junior

Свойство length массива удобно для быстрого изменения размера или очистки массива. Применим length к числовому массиву, чтобы уменьшить число элементов с 5 до 2:

     ```javascript
     var array = [1, 2, 3, 4, 5];
     console.log(array.length); // 5

     array.length = 2;
     console.log(array.length); // 2
     console.log(array); // [1,2]
     ```

 Массив также можно полностью очистить:

     ```javascript
     var array = [1, 2, 3, 4, 5];
     array.length = 0;
     console.log(array.length); // 0
     console.log(array); // []
     ```

---

## Что такое observable

- id: sudheerj-js-409
- tags: javascript, what-is-an-observable
- level: senior

Observable — по сути функция, которая может возвращать поток значений observer синхронно или асинхронно с течением времени. Потребитель получает значения, вызывая метод `subscribe()`.
 Простой пример Observable:

     ```javascript
     import { Observable } from "rxjs";

     const observable = new Observable((observer) => {
       setTimeout(() => {
         observer.next("Message from a Observable!");
       }, 3000);
     });

     observable.subscribe((value) => console.log(value));
     ```

 ![Screenshot](images/observables.png)

 **Примечание:** Observables пока не входят в язык JavaScript, но предлагаются к добавлению

---

## В чём разница между function и class declarations

- id: sudheerj-js-410
- tags: javascript, what-is-the-difference-between-function-
- level: junior

Главное различие между function declaration и class declaration — `hoisting`. Function declarations поднимаются (hoisting), class declarations — нет.

 **Classes:**

     ```javascript
     const user = new User(); // ReferenceError

     class User {}
     ```

 **Constructor Function:**

     ```javascript
     const user = new User(); // No error

     function User() {}
     ```

---

## Что такое async function

- id: sudheerj-js-411
- tags: javascript, what-is-an-async-function
- level: junior

Async function — функция, объявленная с ключевым словом `async`, которая позволяет писать асинхронное promise-based поведение в более чистом стиле без цепочек promises. Такие функции могут содержать ноль или больше выражений `await`.

 Пример async function:

     ```javascript
     async function logger() {
       let data = await fetch("http://someapi.com/users"); // pause until fetch returns
       console.log(data);
     }
     logger();
     ```

 По сути это синтаксический сахар над promises и generators ES2015.

---

## Как предотвратить «проглатывание» ошибок promises

- id: sudheerj-js-412
- tags: javascript, how-do-you-prevent-promises-swallowing-e
- level: junior

При работе с асинхронным кодом ES6 promises в JavaScript сильно упрощают жизнь: нет callback-пирамид и обработки ошибок на каждой второй строке. Но у promises есть подводные камни, и главный — по умолчанию они «проглатывают» ошибки.

 Допустим, вы ожидаете вывод ошибки в console во всех случаях ниже:

     ```javascript
     Promise.resolve("promised value").then(function () {
       throw new Error("error");
     });

     Promise.reject("error value").catch(function () {
       throw new Error("error");
     });

     new Promise(function (resolve, reject) {
       throw new Error("error");
     });
     ```

 Но во многих современных средах JavaScript ошибки не выводятся. Проблему можно решить разными способами:

 1. **Добавить catch в конец каждой цепочки:** Можно добавить catch в конец каждой promise chain

        ```javascript
        Promise.resolve("promised value")
          .then(function () {
            throw new Error("error");
          })
          .catch(function (error) {
            console.error(error.stack);
          });
        ```

 Но это утомительно писать для каждой цепочки и слишком многословно.

 2. **Добавить метод done:** Можно заменить then и catch из первого решения методом done

        ```javascript
        Promise.resolve("promised value").done(function () {
          throw new Error("error");
        });
        ```

 Допустим, нужно получить данные по HTTP и затем асинхронно обработать результат. Блок `done` можно записать так:

        ```javascript
        getDataFromHttp()
          .then(function (result) {
            return processDataAsync(result);
          })
          .done(function (processed) {
            displayData(processed);
          });
        ```

 В будущем, если API библиотеки обработки станет синхронным, блок `done` можно убрать так:

        ```javascript
        getDataFromHttp().then(function (result) {
          return displayData(processDataAsync(result));
        });
        ```

 а если забыть добавить блок `done` к `then`, ошибки останутся незамеченными.

 3. **Расширить ES6 Promises через Bluebird:**
 Bluebird расширяет API ES6 Promises, чтобы избежать проблемы второго решения. В библиотеке есть «default» onRejection handler, который выводит все ошибки отклонённых Promises в stderr. После установки можно обрабатывать необработанные rejections

        ```javascript
        Promise.onPossiblyUnhandledRejection(function (error) {
          throw error;
        });
        ```

 и отбросить rejection — достаточно обработать его пустым catch

        ```javascript
        Promise.reject("error value").catch(function () {});
        ```

---

## Что такое Deno

- id: sudheerj-js-413
- tags: javascript, what-is-deno
- level: junior

Deno — простая, современная и безопасная среда выполнения для JavaScript и TypeScript на движке V8 и языке Rust. Она решает врождённые проблемы Node.js и была официально выпущена в мае 2018 года. В отличие от Node.js, по умолчанию Deno выполняет код в sandbox, то есть runtime не имеет доступа к следующим областям:

 1. Файловой системе
 2. Сети
 3. Выполнению других скриптов
 4. Переменным окружения

---

## Как сделать объект итерируемым в JavaScript

- id: sudheerj-js-414
- tags: javascript, how-do-you-make-an-object-iterable-in-ja
- level: middle

По умолчанию простые объекты не итерируемы. Но объект можно сделать итерируемым, определив на нём свойство `Symbol.iterator`.

 Покажем на примере:

     ```javascript
     const collection = {
       one: 1,
       two: 2,
       three: 3,
       [Symbol.iterator]() {
         const values = Object.keys(this);
         let i = 0;
         return {
           next: () => {
             return {
               value: this[values[i++]],
               done: i > values.length,
             };
           },
         };
       },
     };

     const iterator = collection[Symbol.iterator]();

     console.log(iterator.next()); // → {value: 1, done: false}
     console.log(iterator.next()); // → {value: 2, done: false}
     console.log(iterator.next()); // → {value: 3, done: false}
     console.log(iterator.next()); // → {value: undefined, done: true}
     ```

 Этот процесс можно упростить с помощью generator function:

     ```javascript
     const collection = {
       one: 1,
       two: 2,
       three: 3,
       [Symbol.iterator]: function* () {
         for (let key in this) {
           yield this[key];
         }
       },
     };
     const iterator = collection[Symbol.iterator]();
     console.log(iterator.next()); // {value: 1, done: false}
     console.log(iterator.next()); // {value: 2, done: false}
     console.log(iterator.next()); // {value: 3, done: false}
     console.log(iterator.next()); // {value: undefined, done: true}
     ```

---

## Что такое Proper Tail Call

- id: sudheerj-js-415
- tags: javascript, what-is-a-proper-tail-call
- level: senior

Сначала нужно понять tail call, прежде чем говорить о Proper Tail Call. Tail call — вызов подпрограммы или функции как последнее действие вызывающей функции. **Proper tail call (PTC)** — техника, при которой программа не создаёт дополнительные stack frames для рекурсии, когда вызов функции является tail call.

 Например, классическая (head) рекурсия функции факториала ниже опирается на стек на каждом шаге. Каждый шаг нужно обработать до `n * factorial(n - 1)`

     ```javascript
     function factorial(n) {
       if (n === 0) {
         return 1;
       }
       return n * factorial(n - 1);
     }
     console.log(factorial(5)); //120
     ```

 При использовании tail recursion функции передают все необходимые данные вниз по рекурсии, не опираясь на стек.

     ```javascript
     function factorial(n, acc = 1) {
       if (n === 0) {
         return acc;
       }
       return factorial(n - 1, n * acc);
     }
     console.log(factorial(5)); //120
     ```

 Приведённый паттерн возвращает тот же результат, что и первый. Но аккумулятор хранит итог в аргументе без использования памяти стека при рекурсивных вызовах.

---

## Как проверить, является ли объект promise

- id: sudheerj-js-416
- tags: javascript, how-do-you-check-an-object-is-a-promise-
- level: junior

Если неизвестно, является ли значение promise, оберните его в `Promise.resolve(value)` — вернётся promise:

     ```javascript
     function isPromise(object) {
       if (Promise && Promise.resolve) {
         return Promise.resolve(object) == object;
       } else {
         throw "Promise not supported in your environment";
       }
     }

     var i = 1;
     var promise = new Promise(function (resolve, reject) {
       resolve();
     });

     console.log(isPromise(i)); // false
     console.log(isPromise(promise)); // true
     ```

 Другой способ — проверить тип обработчика `.then()`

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

---

## Как определить, вызвана ли функция как конструктор

- id: sudheerj-js-417
- tags: javascript, how-to-detect-if-a-function-is-called-as
- level: middle

Псевдосвойство `new.target` позволяет определить, была ли функция вызвана как конструктор (через оператор new) или как обычная функция.

 1. Если конструктор или функция вызваны через new, new.target возвращает ссылку на конструктор или функцию.
 2. При обычном вызове функции new.target равен undefined.

     ```javascript
     function Myfunc() {
       if (new.target) {
         console.log("called with new");
       } else {
         console.log("not called with new");
       }
     }

     new Myfunc(); // called with new
     Myfunc(); // not called with new
     Myfunc.call({}); // not called with new
     ```

---

## В чём разница между arguments object и rest parameter

- id: sudheerj-js-418
- tags: javascript, what-are-the-differences-between-argumen
- level: junior

Три основных различия между arguments object и rest parameters:

 1. arguments object похож на массив, но не является массивом. Rest parameters — экземпляры Array.
 2. У arguments object нет методов sort, map, forEach, pop и т.д. У rest parameters эти методы доступны.
 3. Rest parameters — только аргументы без отдельного имени, а arguments object содержит все аргументы, переданные функции

---

## В чём разница между spread operator и rest parameter

- id: sudheerj-js-419
- tags: javascript, what-are-the-differences-between-spread-
- level: junior

Rest parameter собирает все оставшиеся элементы в массив. Spread operator позволяет развернуть iterables (массивы / объекты / строки) в отдельные аргументы/элементы. То есть rest parameter — противоположность spread operator.

---

## Какие бывают виды generators

- id: sudheerj-js-420
- tags: javascript, what-are-the-different-kinds-of-generato
- level: junior

Существует пять видов generators:

 1. **Generator function declaration:**

        ```javascript
        function* myGenFunc() {
          yield 1;
          yield 2;
          yield 3;
        }
        const genObj = myGenFunc();
        ```

 2. **Generator function expressions:**

        ```javascript
        const myGenFunc = function* () {
          yield 1;
          yield 2;
          yield 3;
        };
        const genObj = myGenFunc();
        ```

 3. **Generator method definitions in object literals:**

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

 4. **Определения generator method в class:**

        ```javascript
        class MyClass {
          *myGeneratorMethod() {
            yield 1;
            yield 2;
            yield 3;
          }
        }
        const myObject = new MyClass();
        const genObj = myObject.myGeneratorMethod();
        ```

 5. **Generator как computed property:**

        ```javascript
        const SomeObj = {
          *[Symbol.iterator]() {
            yield 1;
            yield 2;
            yield 3;
          },
        };

        console.log(Array.from(SomeObj)); // [ 1, 2, 3 ]
        ```

---

## Какие встроенные iterables есть в JavaScript

- id: sudheerj-js-421
- tags: javascript, what-are-the-built-in-iterables
- level: junior

Ниже перечислены встроенные iterables в JavaScript:

 1. Arrays и TypedArrays
 2. Strings: итерация по каждому символу или Unicode code-point
 3. Maps: итерация по парам ключ-значение
 4. Sets: итерация по элементам
 5. arguments: array-like специальная переменная в функциях
 6. DOM-коллекции, например NodeList

---

## В чём разница между for...of и for...in

- id: sudheerj-js-422
- tags: javascript, what-are-the-differences-between-for-of-
- level: junior

И for...in, и for...of перебирают структуры данных JavaScript. Разница только в том, по чему они итерируются:

 1. for..in перебирает все enumerable ключи свойств объекта
 2. for..of перебирает значения iterable объекта.

 Разницу объясним на примере:

     ```javascript
     let arr = ["a", "b", "c"];

     arr.newProp = "newVlue";

     // key are the property keys
     for (let key in arr) {
       console.log(key); // 0, 1, 2 & newProp
     }

     // value are the property values
     for (let value of arr) {
       console.log(value); // a, b, c
     }
     ```

 Поскольку цикл for..in перебирает ключи объекта, первый цикл выводит 0, 1, 2 и newProp при итерации по массиву. Цикл for..of перебирает значения структуры данных arr и выводит a, b, c в консоль.

---

## Как определить instance и non-instance properties

- id: sudheerj-js-423
- tags: javascript, how-do-you-define-instance-and-non-insta
- level: senior

Instance properties должны определяться внутри методов класса. Например, свойства name и age определяются внутри constructor так:

     ```javascript
     class Person {
       constructor(name, age) {
         this.name = name;
         this.age = age;
       }
     }
     ```

 Static (class) и prototype data properties должны определяться вне объявления ClassBody. Назначим значение age для класса Person так:

     ```javascript
     Person.staticAge = 30;
     Person.prototype.prototypeAge = 40;
     ```

---

## В чём разница между isNaN и Number.isNaN?

- id: sudheerj-js-424
- tags: javascript, what-is-the-difference-between-isnan-and
- level: junior

1. **isNaN**: глобальная функция `isNaN` преобразует аргумент в Number и возвращает true, если результат равен NaN.
 2. **Number.isNaN**: этот метод не преобразует аргумент. Он возвращает true, когда тип — Number и значение — NaN.

 Разницу покажем на примере:

     ```javascript
     isNaN(‘hello’);   // true
     Number.isNaN('hello'); // false
     ```

---

## Как вызвать IIFE без дополнительных скобок?

- id: sudheerj-js-425
- tags: javascript, how-to-invoke-an-iife-without-any-extra-
- level: junior

Immediately Invoked Function Expressions (IIFE) требуют пары скобок вокруг функции с набором операторов.

     ```js
     (function (dt) {
       console.log(dt.toLocaleTimeString());
     })(new Date());
     ```

 Поскольку и IIFE, и оператор void отбрасывают результат выражения, дополнительные скобки можно избежать, используя `void operator` для IIFE:

     ```js
     void (function (dt) {
       console.log(dt.toLocaleTimeString());
     })(new Date());
     ```

---

## Можно ли использовать выражения в switch cases?

- id: sudheerj-js-426
- tags: javascript, is-that-possible-to-use-expressions-in-s
- level: senior

Выражения в условии switch вы могли видеть, но их можно использовать и в switch cases, присвоив условию switch значение true. Пример погоды по температуре:

     ```js
     const weather = (function getWeather(temp) {
       switch (true) {
         case temp < 0:
           return "freezing";
         case temp < 10:
           return "cold";
         case temp < 24:
           return "cool";
         default:
           return "unknown";
       }
     })(10);
     ```

---

## Как проще всего игнорировать ошибки promise

- id: sudheerj-js-427
- tags: javascript, what-is-the-easiest-way-to-ignore-promis
- level: junior

Самый простой и безопасный способ игнорировать ошибки promise — применить void к ошибке. Этот подход также совместим с ESLint.

     ```js
     await promise.catch((e) => void e);
     ```

---

## Как стилизовать вывод console с помощью CSS?

- id: sudheerj-js-428
- tags: javascript, how-do-style-the-console-output-using-cs
- level: senior

К выводу console можно добавить CSS-стили с помощью спецификатора формата `%c`. Строковое сообщение console добавляется после спецификатора, а CSS-стиль — в другом аргументе. Выведем красный текст через console.log и CSS-спецификатор:

     ```js
     console.log("%cThis is a red text", "color:red");
     ```

 Можно добавить и другие стили. Например, для текста выше можно изменить font-size:

     ```js
     console.log(
       "%cThis is a red text with bigger font",
       "color:red; font-size:20px"
     );
     ```

---

## Что такое nullish coalescing operator (??)?

- id: sudheerj-js-429
- tags: javascript, what-is-nullish-coalescing-operator
- level: junior

Это логический оператор, который возвращает правый операнд, когда левый равен null или undefined, иначе — левый. В отличие от логического OR (||), который возвращает правый операнд при любом falsy значении слева, а не только при null или undefined.

     ```js
     console.log(null ?? true); // true
     console.log(false ?? true); // false
     console.log(undefined ?? true); // true
     ```

---

## Как группировать и вкладывать вывод console

- id: sudheerj-js-430
- tags: javascript, how-do-you-group-and-nest-console-output
- level: senior

`console.group()` группирует связанные сообщения лога для удобного чтения; `console.groupEnd()` закрывает группу. Также можно вкладывать группы для иерархического вывода.

 Например, при логировании данных пользователя:

     ```js
     console.group("User Details");
     console.log("name: Sudheer Jonna");
     console.log("job: Software Developer");

     // Nested Group
     console.group("Address");
     console.log("Street: Commonwealth");
     console.log("City: Los Angeles");
     console.log("State: California");

     // Close nested group
     console.groupEnd();

     // Close outer group
     console.groupEnd();
     ```

 Также можно использовать `console.groupCollapsed()` вместо `console.group()`, если группы должны быть свёрнуты по умолчанию.

---

## В чём разница между dense и sparse arrays?

- id: sudheerj-js-431
- tags: javascript, what-is-the-difference-between-dense-and
- level: junior

Массив, в котором на каждом индексе от первого (0) до последнего (array.length - 1) есть элемент, называется dense array. Если хотя бы на одном индексе элемент отсутствует, массив называется sparse.

 Два примера:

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

---

## Какие способы создания sparse arrays существуют?

- id: sudheerj-js-432
- tags: javascript, what-are-the-different-ways-to-create-sp
- level: junior

В JavaScript есть 4 способа создать sparse arrays:

 1. **Array literal:** пропустить значение в литерале массива
        ```js
        const justiceLeague = ["Superman", "Aquaman", , "Batman"];
        console.log(justiceLeague); // ['Superman', 'Aquaman', empty ,'Batman']
        ```
 2. **Array() constructor:** Вызов `Array(length)` или `new Array(length)`
        ```js
        const array = Array(3);
        console.log(array); // [empty, empty ,empty]
        ```
 3. **Delete operator:** Использование оператора `delete array[index]`
        ```js
        const justiceLeague = ["Superman", "Aquaman", "Batman"];
        delete justiceLeague[1];
        console.log(justiceLeague); // ['Superman', empty, ,'Batman']
        ```
 4. **Increase length property:** Increasing length property of an array
        ```js
        const justiceLeague = ["Superman", "Aquaman", "Batman"];
        justiceLeague.length = 5;
        console.log(justiceLeague); // ['Superman', 'Aquaman', 'Batman', empty, empty]
        ```

---

## В чём разница между setTimeout, setImmediate и process.nextTick?

- id: sudheerj-js-433
- tags: javascript, what-is-the-difference-between-settimeou
- level: junior

1. **Set Timeout:** `setTimeout()` планирует однократный callback через delay миллисекунд.
 2. **Set Immediate:** `setImmediate` выполняет функцию сразу после завершения текущего event loop.
 3. **Process NextTick:** если `process.nextTick()` вызван в данной фазе, все переданные callbacks выполняются до продолжения event loop. Это блокирует event loop и может вызвать I/O starvation при рекурсивных вызовах `process.nextTick()`.

---

## Как развернуть массив без изменения исходного?

- id: sudheerj-js-434
- tags: javascript, how-do-you-reverse-an-array-without-modi
- level: senior

Метод `reverse()` меняет порядок элементов в массиве, но мутирует исходный массив. Простой пример:

     ```javascript
     const originalArray = [1, 2, 3, 4, 5];
     const newArray = originalArray.reverse();

     console.log(newArray); // [ 5, 4, 3, 2, 1]
     console.log(originalArray); // [ 5, 4, 3, 2, 1]
     ```

 Есть несколько способов не мутировать исходный массив:

 1. **С методами slice и reverse:**
 Вызовите `slice()` для поверхностной копии, затем `reverse()` на копии.

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = originalArray.slice().reverse(); //Slice an array gives a new copy

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

 2. **С методами spread и reverse:**
 Используйте spread syntax (...) для копии массива, затем `reverse()` на копии.

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = [...originalArray].reverse();

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

 3. **С методами reduce и spread:**
 Выполните reducer по элементам массива и добавляйте накопленный массив справа через spread syntax.

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = originalArray.reduce((accumulator, value) => {
          return [value, ...accumulator];
        }, []);

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

 4. **С методами reduceRight и spread:**
 Выполните правый reducer (в противоположном направлении reduce) и добавляйте накопленный массив слева через spread syntax.

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = originalArray.reduceRight((accumulator, value) => {
          return [...accumulator, value];
        }, []);

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

 5. **С методами reduceRight и push:**
 Выполните правый reducer и добавляйте текущее значение в аккумулятор через `push`.

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = originalArray.reduceRight((accumulator, value) => {
          accumulator.push(value);
          return accumulator;
        }, []);

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

---

## Как создать пользовательский HTML-элемент?

- id: sudheerj-js-435
- tags: javascript, how-do-you-create-custom-html-element
- level: senior

Создание пользовательского HTML-элемента включает два основных шага:

 1. **Define your custom HTML element:** Сначала определите класс, расширяющий `HTMLElement`.
 Свойства компонента (стили, текст и т.д.) задайте в методе `connectedCallback`.
 **Примечание:** Браузер предоставляет `customElements.define` для регистрации элемента.
        ```javascript
        class CustomElement extends HTMLElement {
          connectedCallback() {
            this.innerHTML = "This is a custom element";
          }
        }
        customElements.define("custom-element", CustomElement);
        ```
 2. **Use custom element just like other HTML element:** Объявите пользовательский элемент как HTML-тег.

     ```javascript
        <body>
             <custom-element>
        </body>
     ```

---

## Что такое глобальный контекст выполнения (global execution context)?

- id: sudheerj-js-436
- tags: javascript, what-is-global-execution-context
- level: junior

Глобальный контекст выполнения — контекст по умолчанию (первый), который создаёт движок JavaScript до выполнения любого кода (при загрузке файла в браузере). Весь глобальный код вне функций и объектов выполняется в этом контексте. Поскольку движок JS однопоточный, существует один глобальный контекст выполнения.

 Например, код ниже (кроме кода внутри функций) выполняется в глобальном контексте:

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

---

## Что такое контекст выполнения функции (function execution context)?

- id: sudheerj-js-437
- tags: javascript, what-is-function-execution-context
- level: junior

При вызове функции движок JavaScript создаёт внутри глобального контекста выполнения (GEC) отдельный контекст — контекст выполнения функции (FEC) — для вычисления и выполнения кода этой функции.

---

## Что такое debouncing?

- id: sudheerj-js-438
- tags: javascript, what-is-debouncing
- level: junior

Debouncing — приём программирования, ограничивающий частоту выполнения функции. Функция срабатывает только после того, как с момента последнего вызова прошло заданное время. Это предотвращает лишние вызовы и помогает оптимизировать производительность, снизить нагрузку на CPU и число API-запросов.

 Например, когда пользователь вводит текст в поле поиска, обычно ждут, пока он закончит печатать, прежде чем запрашивать подсказки. Без debouncing API вызывался бы на каждое нажатие клавиши, что ухудшает производительность. С debouncing вызов откладывается, пока пользователь не перестанет печатать на заданный период (например, 300 мс). Если он снова печатает до истечения таймера, таймер сбрасывается.

 **Типичные сценарии debouncing:**

 * Подсказки в поле поиска (запрос после паузы в наборе)
 * Автосохранение текстовых полей (сохранение после остановки ввода)
 * Защита от двойного клика по кнопкам
 * Эффективная обработка resize и scroll

 **Пример функции debounce:**

 JavaScript

    ```css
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

 **Пример использования:**

    ```css
    function fetchResults() {
      console.log("Fetching input suggestions");
    }
    const processChange = debounce(fetchResults, 300);

    // Attach to input element
    <input type="text" onkeyup="processChange()" />

    // Attach to button
    <button onclick="processChange()">Click me</button>

    // Attach to window event
    window.addEventListener("scroll", processChange);
    ```

 **Как это работает:** 
 При вызове `processChange` (например, при вводе или клике) отменяется отложенное выполнение, и функция планируется после указанной задержки. Если до истечения задержки происходит новое событие, таймер сбрасывается, и функция выполнится только после паузы в событиях.

 Debouncing — важный инструмент для улучшения UX и производительности, особенно при частых повторяющихся событиях.

---

## Что такое throttling?

- id: sudheerj-js-439
- tags: javascript, what-is-throttling
- level: junior

Throttling — приём, ограничивающий частоту выполнения функции. При непрерывных событиях (resize, scroll, движение мыши) обработчик вызывается не чаще заданного интервала. Это снижает число тяжёлых вызовов и узкие места по производительности.

 **Типичные сценарии:**

 * События изменения размера окна
 * События прокрутки
 * Движение и перетаскивание мыши
 * Ограничение частоты API

 **Как работает throttling?**
 Функция выполняется не чаще одного раза за интервал; лишние вызовы игнорируются до истечения интервала.

 **Пример: реализация и использование throttle**

      ```css
      // Simple throttle function: allows 'func' to run at most once every 'limit' ms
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

      // Usage: throttling a scroll event handler
      function handleScrollAnimation() {
        console.log('Scroll event triggered');
      }

      window.addEventListener(
        "scroll",
        throttle(handleScrollAnimation, 100) // Will run at most once every 100ms
      );
      ```

---

## Что такое optional chaining?

- id: sudheerj-js-440
- tags: javascript, what-is-optional-chaining
- level: junior

По официальной документации MDN, оператор optional chaining (?.) позволяет читать значение свойства, расположенного глубоко в цепочке связанных объектов, без явной проверки каждой ссылки в цепочке.

 Оператор ?. похож на оператор цепочки `.`, но вместо ошибки при nullish-ссылке (null или undefined) выражение завершается с результатом `undefined`. При вызове функций возвращает `undefined`, если функция не существует.

     ```js
     const adventurer = {
       name: "Alice",
       cat: {
         name: "Dinah",
       },
     };

     const dogName = adventurer.dog?.name;
     console.log(dogName);
     // expected output: undefined

     console.log(adventurer.someNonExistentMethod?.());
     // expected output: undefined
     ```

---

## Что такое environment record?

- id: sudheerj-js-441
- tags: javascript, what-is-an-environment-record
- level: junior

По спецификации ECMAScript 262 (9.1):

 > [Environment Record](https://262.ecma-international.org/12.0/#sec-environment-records) — тип спецификации, описывающий связь идентификаторов с конкретными переменными и функциями на основе лексической вложенности кода ECMAScript.

 Обычно Environment Record связан с определённой синтаксической конструкцией ECMAScript, например FunctionDeclaration, BlockStatement или блоком catch в TryStatement.

 При каждом выполнении такого кода создаётся новый Environment Record для фиксации привязок идентификаторов, созданных этим кодом.

---

## Как проверить, что переменная — массив?

- id: sudheerj-js-442
- tags: javascript, how-to-verify-if-a-variable-is-an-array
- level: senior

Проверить, является ли переменная массивом, можно тремя способами:

 1. Метод Array.isArray():

 Утилита `Array.isArray(value)` определяет, является ли value массивом. Возвращает true для массива и false в остальных случаях.

        ```javascript
        const numbers = [1, 2, 3];
        const user = { name: "John" };
        Array.isArray(numbers); // true
        Array.isArray(user); //false
        ```

 2. Оператор instanceof:

 Оператор instanceof проверяет тип массива во время выполнения. Возвращает true, если переменная — Array, иначе false.

        ```javascript
        const numbers = [1, 2, 3];
        const user = { name: "John" };
        console.log(numbers instanceof Array); // true
        console.log(user instanceof Array); // false
        ```

 3. Проверка типа constructor:

 Свойство constructor переменной используется для определения, является ли переменная типом Array.

        ```javascript
        const numbers = [1, 2, 3];
        const user = { name: "John" };
        console.log(numbers.constructor === Array); // true
        console.log(user.constructor === Array); // false
        ```

---

## Что такое pass by value и pass by reference?

- id: sudheerj-js-443
- tags: javascript, what-is-pass-by-value-and-pass-by-refere
- level: junior

Pass-by-value создаёт новую область памяти и копирует значение. Примитивы (string, number, boolean и т.д.) действительно создают новую копию. Поэтому изменение одного значения не влияет на другое — значения независимы.

     ```javascript
     let a = 5;
     let b = a;

     b++;
     console.log(a, b); //5, 6
     ```

 В приведённом фрагменте значение `a` присвоено `b`, затем `b` увеличено. Поскольку для `b` создана новая область памяти, изменение `b` не влияет на `a`.

 Pass by reference не создаёт новую область памяти: новая переменная получает адрес памяти исходной. Непримитивы (объекты, массивы, функции) получают ссылку на исходную переменную. Изменение одного значения влияет на другое.

     ```javascript
     let user1 = {
       name: "John",
       age: 27,
     };
     let user2 = user1;
     user2.age = 30;

     console.log(user1.age, user2.age); // 30, 30
     ```

 В приведённом фрагменте изменение свойства `age` одного объекта влияет на другой из-за общей ссылки.

---

## В чём разница между primitives и non-primitives?

- id: sudheerj-js-444
- tags: javascript, what-are-the-differences-between-primiti
- level: junior

В JavaScript есть и primitives, и non-primitives. Основные различия:

 | Primitives | Non-primitives |
 | -------------------------- | -------------------- |
 | Предопределённые типы | Создаются разработчиком |
 | Неизменяемые (immutable) | Изменяемые (mutable) |
 | Сравнение по значению | Сравнение по ссылке |
 | Хранятся в stack | Хранятся в heap |
 | Содержат конкретное значение | Могут содержать NULL |

---

## Как создать собственный bind-метод с помощью call или apply?

- id: sudheerj-js-445
- tags: javascript, how-do-you-create-your-own-bind-method-u
- level: senior

Пользовательскую bind-функцию нужно создать на Function prototype, чтобы использовать её как встроенные методы. Она должна возвращать функцию, похожую на оригинальный bind, а внутренняя реализация должна вызывать apply.

 Функция, которую привязывают через пользовательский `myOwnBind`, выступает как привязанная функция (`boundTargetFunction`), а аргумент — как объект для вызова apply.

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

---

## В чём разница между pure и impure functions?

- id: sudheerj-js-446
- tags: javascript, what-are-the-differences-between-pure-an
- level: junior

Основные различия между pure и impure functions:

| Pure function | Impure function |
| ----------------------------------- | ---------------------------------------------------------------------- |
| Не имеет побочных эффектов | Имеет побочные эффекты |
| Всегда возвращает один и тот же результат | Возвращает разный результат при каждом вызове |
| Легко читать и отлаживать | Сложнее читать и отлаживать из-за внешнего кода |

---

## Что такое referential transparency?

- id: sudheerj-js-447
- tags: javascript, what-is-referential-transparency
- level: junior

Выражение в JavaScript, которое можно заменить его значением без изменения поведения программы, называется referentially transparent. Pure functions обладают referential transparency.

```
const add = (x, y) => x + y;
const multiplyBy2 = (x) => x * 2;

//Now add (2, 3) can be replaced by 5.

multiplyBy2(add(2, 3));
```

---

## Какие возможные побочные эффекты есть в JavaScript?

- id: sudheerj-js-448
- tags: javascript, what-are-the-possible-side-effects-in-ja
- level: junior

Побочный эффект — изменение состояния при вызове функции или выражения. Такие эффекты по умолчанию делают функцию impure. Ниже перечислены побочные эффекты, делающие функцию impure:

- HTTP-запросы. Асинхронные функции вроде fetch и promise — impure.
- Манипуляции с DOM
- Мутация входных данных
- Вывод на экран или в консоль: например, `console.log()` и `alert()`
- Получение текущего времени
- Вызовы `Math.random()`: изменяют внутреннее состояние объекта Math

---

## Что такое compose и pipe functions?

- id: sudheerj-js-449
- tags: javascript, what-are-compose-and-pipe-functions
- level: junior

Compose и pipe — два приёма функционального программирования для упрощения сложных операций и повышения читаемости кода. Они не встроены в JavaScript и реализуются как higher-order functions. `compose()` применяет любое число функций справа налево к результату предыдущей функции.

---

## Что такое module pattern?

- id: sudheerj-js-450
- tags: javascript, what-is-module-pattern
- level: junior

Module pattern — шаблон проектирования, объединяющий набор переменных и функций в одной области видимости и возвращающий их как объект. В JavaScript нет access specifiers, как в Java или Python, для private scope. Используется IIFE (Immediately Invoked Function Expression) для приватной области — замыкание, защищающее переменные и методы.

 Module pattern выглядит так:

     ```javascript
     (function () {
       // Private variables or functions goes here.

       return {
         // Return public variables or functions here.
       };
     })();
     ```

 Пример module pattern для сотрудника с приватным и публичным доступом:

     ```javascript
     const createEmployee = (function () {
       // Private
       const name = "John";
       const department = "Sales";
       const getEmployeeName = () => name;
       const getDepartmentName = () => department;

       // Public
       return {
         name,
         department,
         getName: () => getEmployeeName(),
         getDepartment: () => getDepartmentName(),
       };
     })();

     console.log(createEmployee.name);
     console.log(createEmployee.department);
     console.log(createEmployee.getName());
     console.log(createEmployee.getDepartment());
     ```

 **Примечание:** имитирует концепции классов с приватными переменными и методами.

---

## Что такое композиция функций (Function Composition)?

- id: sudheerj-js-451
- tags: javascript, what-is-function-composition
- level: junior

Это подход, при котором результат одной функции передаётся следующей, та — ещё одной, и так до выполнения финальной функции, дающей итоговый результат.

     ```javascript
     //example
     const double = (x) => x * 2;
     const square = (x) => x * x;

     var output1 = double(2);
     var output2 = square(output1);
     console.log(output2);

     var output_final = square(double(2));
     console.log(output_final);
     ```

---

## Как использовать await вне async function до ES2022?

- id: sudheerj-js-452
- tags: javascript, how-to-use-await-outside-of-async-functi
- level: senior

До ES2022 попытка использовать await вне async function приводила к SyntaxError.

     ```javascript
     await Promise.resolve(console.log("Hello await")); // SyntaxError: await is only valid in async function
     ```

 Но проблему можно решить через IIFE (Immediately Invoked Function Expression):

     ```javascript
     (async function () {
       await Promise.resolve(console.log("Hello await")); // Hello await
     })();
     ```

 В ES2022 можно писать top-level await без обходных приёмов.

     ```javascript
     await Promise.resolve(console.log("Hello await")); //Hello await
     ```

---

## Для чего нужно ключевое слово this в JavaScript?

- id: sudheerj-js-453
- tags: javascript, what-is-the-purpose-of-the-this-keyword-
- level: junior

Ключевое слово `this` в JavaScript ссылается на **объект, выполняющий текущую функцию**. Его значение определяется **способом вызова функции**, а не местом объявления. `this` важен для объектно-ориентированного и event-driven кода: методы работают с данными объекта, которому принадлежат.

 **Пример 1: this в глобальном контексте**

  ```javascript
  console.log(this);
  ```

 - В глобальном контексте `this` ссылается на глобальный объект (например, window в браузере).

 **Пример 2: this в функции**

  ```javascript
  function displayThis() {
    console.log(this);
  }

  displayThis();
  ```

 - В обычной функции `this` в non-strict mode ссылается на глобальный объект (window в браузере, global в Node.js). В strict mode — undefined.

 **Пример 3: this в методе**

  ```javascript
  const person = {
    name: "John",
    greet: function () {
      console.log("Hello, " + this.name);
    },
  };

  person.greet();
  ```

 - В методе `this` ссылается на объект-владелец метода (в данном случае person).

 **Пример 4: this в обработчике события**

  ```javascript
   document.getElementById("myButton").addEventListener("click", function () {
            console.log(this);
   });
  ```

 - В обработчике события `this` ссылается на элемент, вызвавший событие (кнопку в этом примере).

 **Пример 5: `this` с arrow functions**

  ```javascript
        const obj = {
          age: 42,
          regular: function() { console.log(this.age); },
          arrow: () => { console.log(this.age); }
        };
        obj.regular(); // 42 (this refers to obj)
        obj.arrow();   // undefined (this refers to the outer scope, not obj)
  ```
 - У arrow functions нет собственной привязки `this`; они наследуют её из окружающего (лексического) контекста.

 **Пример 6: this в constructor functions / classes**
 
  ```javascript
    function Person(name) {
      this.name = name;
    }
    
    const p1 = new Person('Sudheer');
    console.log(p1.name); // Sudheer
  ```
 - При использовании с `new` `this` ссылается на вновь созданный объект.

---

## Для чего используются closures?

- id: sudheerj-js-454
- tags: javascript, what-are-the-uses-of-closures
- level: junior

Closures — мощная возможность JavaScript. Функции сохраняют доступ к переменным внешней (охватывающей) области видимости даже после завершения внешней функции. То есть функция внутри другой функции может обращаться к переменным внешней функции после её return.
 Типичные сценарии использования closures:

- Приватность данных: создание приватных переменных и методов. Переменные во внешней функции и возврат внутренних функций с доступом к ним дают инкапсуляцию.

- Фабрики функций: функции с предустановленными параметрами для нескольких функций с похожим поведением и разной конфигурацией.

- Callback-функции: в асинхронном коде, обработчиках событий и AJAX. Внутренняя функция захватывает переменные внешней области.

- Мемоизация: кэширование результатов дорогих вызовов; внутренняя функция помнит предыдущие результаты.

- Итераторы и генераторы: создание iterators и generators для работы с коллекциями данных.

---

## Какие фазы у execution context?

- id: sudheerj-js-455
- tags: javascript, what-are-the-phases-of-execution-context
- level: junior

Execution context в JavaScript — структура данных с информацией, необходимой для выполнения фрагмента кода. Включает сам код, значения переменных и scope chain — цепочку объектов для разрешения имён переменных.

У execution context две фазы:

- Creation phase: движок создаёт execution context и настраивает окружение скрипта, включая variable object и scope chain.
- Execution phase: движок выполняет код в execution context — вычисляет выражения, присваивает значения переменным, вызывает функции.

Execution context создаётся при вызове функции. Код функции выполняется в этом контексте. При return контекст уничтожается.

---

## Какие возможные причины memory leaks?

- id: sudheerj-js-456
- tags: javascript, what-are-the-possible-reasons-for-memory
- level: junior

Memory leaks ухудшают производительность, замедляют загрузку и могут вызывать сбои веб-приложений. Распространённые причины:

 1. Чрезмерное использование глобальных переменных или пропуск ключевого слова `var` в локальной области.
 2. Забытые таймеры `setTimeout` или `setInterval`.
 3. Closures удерживают ссылки на переменные родительской области, из-за чего переменные могут не собираться garbage collector, даже если больше не используются.

---

## Какие техники оптимизации использует движок V8?

- id: sudheerj-js-457
- tags: javascript, what-are-the-optimization-techniques-of-
- level: junior

Движок V8 использует следующие техники оптимизации:

 1. **Inline expansion:** оптимизация компилятора — замена вызовов функций соответствующими блоками кода.
 2. **Copy elision:** оптимизация компилятора, предотвращающая дорогое дублирование или копирование лишних объектов.
 3. **Inline caching:** runtime-оптимизация с кэшированием выполнения прежних задач для быстрого поиска при повторном выполнении той же задачи.

---

## Какие примеры встроенных higher-order functions?

- id: sudheerj-js-458
- tags: javascript, what-are-the-examples-of-built-in-higher
- level: junior

В JavaScript есть встроенные higher-order functions для массивов, строк, DOM и promise methods. Они дают высокий уровень абстракции. Примеры по категориям:

 1. **arrays:** map, filter, reduce, sort, forEach, some и др.
 2. **DOM:** метод `element.addEventListener(type, handler)` принимает функцию-обработчик вторым аргументом.
 3. **Strings:** метод replace().

---

## Какие преимущества у higher-order functions?

- id: sudheerj-js-459
- tags: javascript, what-are-the-benefits-higher-order-funct
- level: junior

Основные преимущества higher-order functions:
 1. Абстракция
 2. Повторное использование
 3. Неизменяемость (immutability)
 4. Модульность

---

## Как создать polyfills для методов map, filter и reduce?

- id: sudheerj-js-460
- tags: javascript, how-do-you-create-polyfills-for-map-filt
- level: senior

Polyfills для map, filter и reduce можно создать через array prototype.

1. **map:**

 Синтаксис встроенного `Array.map` поможет написать polyfill. Метод map принимает callback и может получать три аргумента:

 i. Текущее значение
 ii. Индекс текущего значения (опционально)
 iii. Массив (опционально)

 Синтаксис:

    ```js
    let newArray = arr.map(callback(currentValue[, index, arr) {
       // return new array after executing the code
    })
    ```

 Создадим polyfill для map по этому синтаксису:

    ```js
    Array.prototype.myMap = function (cb) {
      let newArr = [];
      for (let i = 0; i < this.length; i++) {
        newArr.push(cb(this[i], i, this));
      }
      return newArr;
    };

    const nums = [1, 2, 3, 4, 5];
    const multiplyByTwo = nums.myMap((x) => x * 2);
    console.log(multiplyByTwo); // [2, 4, 6, 8, 10]
    ```

 В коде выше для пользовательского метода использовано имя 'myMap', чтобы избежать конфликта со встроенным методом.

2. **filter:**
 Аналогично map, метод `Array.filter` принимает callback с тремя аргументами:

 i. Текущее значение
 ii. Индекс текущего значения (опционально)
 iii. Массив (опционально)

 Синтаксис:

    ```js
    let newArray = arr.filter(callback(currentValue[, index, arr) {
      // return new array whose elements satisfy the callback conditions
    })
    ```

 Создадим polyfill для filter:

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

3. **reduce:**

 Синтаксис встроенного `Array.reduce` поможет написать polyfill. Метод reduce принимает callback первым аргументом и начальное значение вторым.

 Callback может получать четыре аргумента:
 i. Accumulator
 ii. Текущее значение
 iii. Индекс текущего значения (опционально)
 iv. Массив (опционально)

 Синтаксис:

        ```js
        arr.reduce(callback((acc, curr, i, arr) => {}), initValue);
        ```
 Создадим polyfill для reduce:

        ```js
        Array.prototype.myReduce = function(cb, initialValue) {
            let accumulator = initialValue;
            for(let i=0; i< this.length; i++) {
                accumulator = accumulator ? cb(accumulator, this[i], i, this) : this[i];
            }
            return accumulator;
        }
          const nums = [1, 2, 3, 4, 5, 6];
          const sum = nums.myReduce((acc, curr, i, arr) => {
            return acc += curr
          }, 0);
          console.log(sum); // 21
        ```

---

## В чём разница между map и forEach?

- id: sudheerj-js-461
- tags: javascript, what-is-the-difference-between-map-and-f
- level: junior

И map, и forEach перебирают массивы, но различаются по поведению.

 1. **Возвращаемые значения:** `map` возвращает новый массив с преобразованными элементами, а `forEach` возвращает `undefined`, хотя оба перебирают элементы.

    ```javascript
      const arr = [1, 2, 3, 4, 5];
      arr.map(x => x * x); // [1, 4, 9, 16, 25]
      arr.forEach(x => x * x); //

      Метод `forEach()` в JavaScript всегда возвращает `undefined`, потому что `forEach()` итерирует массив и выполняет побочные эффекты для каждого элемента, а не возвращает новый массив и не преобразует исходный.
    ```

 2. **Цепочки методов:** `map` можно выстраивать в цепочку с `reduce`, `filter`, `sort` и др. `forEach` нельзя — он возвращает `undefined`.

    ```javascript
    const arr = [1, 2, 3, 4, 5];
    arr.map((x) => x * x).reduce((total, cur) => total + cur); // 55
    arr.forEach((x) => x * x).reduce((total, cur) => total + cur); //Uncaught TypeError: Cannot read properties of undefine(reading 'reduce')
    ```

 3. **Мутация:** `map` не мутирует исходный массив, возвращая новый. `forEach` тоже не мутирует массив, но его callback может изменять исходный массив.

 **Примечание:** Оба метода существуют с ES5.

---

## Пример операторов, на которые влияет automatic semicolon insertion

- id: sudheerj-js-462
- tags: javascript, give-an-example-of-statements-affected-b
- level: senior

Парсер JavaScript автоматически добавляет точку с запятой при разборе исходного кода. Ниже распространённые операторы, на которые влияет Automatic Semicolon Insertion (ASI):

 1. Пустой оператор
 2. Оператор var
 3. Expression statement
 4. Оператор do-while
 5. Оператор continue
 6. Оператор break
 7. Оператор return
 8. Оператор throw

---

## Какие фазы событий есть в браузере?

- id: sudheerj-js-463
- tags: javascript, what-are-the-event-phases-of-a-browser
- level: junior

В JavaScript у распространения события 3 фазы:

 1. **Capturing phase:** фаза спуска сверху DOM-дерева к целевому элементу при клике по вложенному элементу. До достижения целевого элемента срабатывает событие click каждого родителя.

 2. **Target phase:** фаза, когда событие достигло целевого элемента.

 3. **Bubbling phase:** обратная capturing phase. Событие всплывает от целевого элемента через родителей и предков до глобального объекта window.

 Наглядное представление этих трёх фаз в DOM:

 ![Screenshot](images/event-flow.png)

---

## Какие реальные сценарии использования Proxy?

- id: sudheerj-js-464
- tags: javascript, what-are-the-real-world-use-cases-of-pro
- level: senior

Proxy редко используют в повседневной JavaScript-разработке, но они открывают множество интересных паттернов. Реальные примеры:

 1. Vue 3 использовал Proxy для реактивного состояния
 2. SolidJS реализовал reactive stores
 3. Immer.js построен на Proxy для отслеживания immutable-обновлений
 4. ZenStack расширил Prisma ORM слоем контроля доступа

---

## Что такое hidden classes?

- id: sudheerj-js-465
- tags: javascript, what-are-hidden-classes
- level: junior

Поскольку JavaScript — динамический язык, свойства и методы объектов можно добавлять и удалять во время выполнения. Это увеличивает число динамических dictionary lookups (объекты в памяти реализованы как hash tables) при чтении свойства.

 Рассмотрим пример добавления свойств `age` и `gender` во время выполнения:

     ```javascript
     function Person(name) {
       this.name = name;
     }

     var person1 = new Person("John");
     var person2 = new Person("Randy");

     person1.age = 40;
     person1.gender = "Male";

     person2.gender = "Female";
     person2.age = 50;
     ```

 Из-за этого производительность JavaScript ниже, чем у contiguous buffer в нединамических языках. Движок V8 предложил **hidden classes** для оптимизации доступа к свойствам. Оптимизация достигается совместным использованием hidden classes у объектов, созданных одинаково. Hidden classes прикрепляются к каждому объекту для отслеживания его shape.

 Когда V8 видит объявление constructor function (например, Person), создаётся hidden class (скажем, Class01) без смещений. После первого присваивания (`this.name = name`) V8 создаёт новый hidden class (Class02), наследующий Class01, и назначает свойству offset 0. Компилятор может пропустить dictionary lookup при чтении того же свойства (name) и сразу обратиться к Class02. То же происходит при добавлении новых свойств.

 Например, добавление `age` и `gender` в `Person` ведёт к переходам hidden classes (Class02 -> Class03 -> Class04). При создании второго объекта на основе Person разделяются Class01 и Class02. Class03 и Class04 не разделяются, если второй объект изменён в другом порядке присваивания свойств.

 Поскольку person1 и person2 не разделяют hidden classes, V8 не может использовать **Inline Caching** для быстрого доступа к свойствам.

---

## Что такое inline caching?

- id: sudheerj-js-466
- tags: javascript, what-is-inline-caching
- level: junior

Inline caching — оптимизация, основанная на том, что повторные вызовы одной функции часто происходят с объектами одного типа. Компилятор V8 кэширует типы объектов, переданных параметром в недавних вызовах. При следующем вызове той же функции тип ищется в кэше.

Пример, где компилятор кэширует shape type при повторных вызовах в цикле:

```
let shape = { width: 30, height: 20 }; // Compiler store the type in cache as { width: <int>, height: <int>} after repeated calls

function area(obj) {
  //Calculate area
}
for (let i = 0; i < 100; i++) {
  area(shape);
}
```

После нескольких успешных вызовов area с тем же hidden class V8 пропускает lookup hidden class и добавляет offset свойства к указателю объекта, ускоряя выполнение.

Существует три основных типа inline caching:

1. Monomorphic: оптимизированный кэш, когда всегда передаются объекты одного типа.
2. Polymorphic: частично оптимизированный кэш с ограниченным числом разных типов объектов.
3. Megamorphic: неоптимизированный кэш, когда может передаваться любое число разных объектов.

---

## Какие способы выполнения внешних скриптов существуют?

- id: sudheerj-js-467
- tags: javascript, what-are-the-different-ways-to-execute-e
- level: junior

Есть три способа выполнения внешних скриптов:

 1. async: скрипт загружается параллельно с разбором страницы и выполняется сразу после загрузки, даже до завершения разбора. Разбор страницы прерывается после полной загрузки скрипта, затем скрипт выполняется, после чего разбор продолжается.

 Синтаксис async:

        ```html
        <script src="demo.js" async></script>
        ```

 2. defer: скрипт загружается параллельно с разбором страницы и выполняется после завершения разбора.

 Синтаксис defer:

        ```html
        <script src="demo.js" defer></script>
        ```

 3. Без async и defer: скрипт загружается и выполняется сразу, блокируя разбор страницы до завершения выполнения.

 **Примечание:** атрибуты async или defer используйте только при наличии атрибута `src`.

---

## Что такое Lexical Scope?

- id: sudheerj-js-468
- tags: javascript, what-is-lexical-scope
- level: junior

Lexical scope — возможность области видимости функции обращаться к переменным родительской области.

     ```js
     <script>
             function x(){
               var a=10;
               function y(){
                   console.log(a); // will print a , because of lexical scope, it will first look 'a' in
               //its local memory space and then in its parent functions memory space
               }
               y();
           }
           x();
     </script>
     ```

---

## Как определить системную тёмную тему в JavaScript?

- id: sudheerj-js-469
- tags: javascript, how-to-detect-system-dark-mode-in-javasc
- level: senior

Комбинация `Window.matchMedia()` и media query проверяет, выбрана ли в ОС тёмная цветовая схема. Нужно передать CSS media query `prefers-color-scheme`.

 Пример использования:

     ```javascript
     const hasDarkColorScheme = () =>
       window.matchMedia &&
       window.matchMedia("(prefers-color-scheme: dark)").matches;
     ```

 Изменения системной цветовой схемы можно отслеживать через `addEventListener`:

     ```javascript
     window
       .matchMedia("(prefers-color-scheme: dark)")
       .addEventListener("change", (event) => {
         const theme = event.matches ? "dark" : "light";
       });
     ```

 **Примечание:** метод matchMedia возвращает объект **MediaQueryList** с информацией из media query.

---

## Для чего нужен метод requestAnimationFrame?

- id: sudheerj-js-470
- tags: javascript, what-is-the-purpose-of-requestanimationf
- level: junior

Метод `requestAnimationFrame()` в JavaScript планирует вызов функции перед следующей перерисовкой окна браузера, что позволяет создавать плавные и эффективные анимации. Он используется для анимаций и визуальных обновлений и важен для производительности при анимации элементов в вебе.

```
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
```

---

## В чём разница между методами substring и substr?

- id: sudheerj-js-471
- tags: javascript, what-is-the-difference-between-substring
- level: junior

И `substring`, и `substr` извлекают части строки, но есть различия в **синтаксисе** и **поведении** методов substring() и substr().

 1. `substring(start, end)`
 - **Параметры:**
 - `start`: индекс начала извлечения (включительно).
 - `end`: индекс конца извлечения (исключительно).
 - **Поведение:**
 - Если `start > end`, аргументы **меняются местами**.
 - Отрицательные значения трактуются как `0`.

         ```javascript
          let str = "Hello World";
          console.log(str.substring(0, 5));   // "Hello"
          console.log(str.substring(5, 0));   // "Hello" (swapped)
          console.log(str.substring(-3, 4));  // "Hell" (negative = 0)
         ```
 2. `substr(start, length)` _(устарел)_

 - **Параметры:**
 - `start`: индекс начала извлечения.
 - `length`: число извлекаемых символов.
 - **Поведение:**
 - Отрицательный `start` считается с **конца** строки.
 - Без `length` извлекается до конца строки.

         ```javascript
         let str = "Hello World"; console.log(str.substr(0, 5)); // "Hello" 
         console.log(str.substr(-5, 3)); // "Wor" (starts from 'W')`
         ```
 **Примечание:** substr() считается legacy в ECMAScript, по возможности лучше его не использовать.

---

## Как узнать число параметров, ожидаемых функцией?

- id: sudheerj-js-472
- tags: javascript, how-to-find-the-number-of-parameters-exp
- level: senior

У объекта функции есть свойство **length**, показывающее число формальных параметров. Это статическое значение, а не число аргументов при вызове (**arguments.length**). Базовое использование:

```
function multiply(x, y) {
  return x * y;
}

function sum(a, b, c) {
  return a + b + c;
}

console.log(multiply.length); //2
console.log(sum.length); //3
```

Но при использовании length есть важные правила:

1. **Значения по умолчанию:** учитываются только параметры до значения по умолчанию.
   ```javascript
   function sum(a, b = 2, c = 3) {
     return a + b + c;
   }
   console.log(sum.length); // 1
   ```
2. **Rest params:** rest parameters не входят в length.
   ```javascript
   function sum(a, b, ...moreArgs) {
     let total = a + b;
     for (const arg of moreArgs) {
       total += arg;
     }
     return total;
   }
   console.log(sum.length); // 2
   ```
3. **Destructuring patterns:** каждый destructuring pattern считается одним параметром.

   ```javascript
   function func([a, b], { x, y }) {
     console.log(a + b, x, y);
   }

   console.log(func.length); // 2
   ```

**Примечание:** Function constructor — тоже объект функции, у него length равен 1.

---

## Что такое globalThis и зачем он нужен?

- id: sudheerj-js-473
- tags: javascript, what-is-globalthis-and-what-is-the-impor
- level: senior

Сегодня JavaScript используется в разных средах, у каждой своя объектная модель. Поэтому доступ к глобальному объекту реализован по-разному:

 1. В браузере — через `window`, `self` или `frames`.
 2. В Node — через `global`.
 3. В Web Workers — через `self`.

Свойство `globalThis` даёт стандартный способ доступа к глобальному объекту без отдельного кода для каждой среды. Пример из разных сред:

```
//1. browser environment
console.log(globalThis); // => Window {...}

//2. node.js environment
console.log(globalThis); // => Object [global] {...}

//3. web worker environment
console.log(globalThis); // => DedicatedWorkerGlobalScope {...}
```

---

## Какие методы массивов мутируют массив?

- id: sudheerj-js-474
- tags: javascript, what-are-the-array-mutation-methods
- level: junior

Методы массивов JavaScript делятся на две группы:
1. Мутирующие методы: напрямую изменяют исходный массив.
1. Немутирующие методы: возвращают новый массив без изменения исходного.

Всего 9 методов мутируют массивы:

1. **push:** добавляет один или несколько элементов в конец и возвращает новую длину.
2. **pop:** удаляет последний элемент и возвращает его.
3. **unshift:** добавляет элементы в начало и возвращает новую длину.
4. **shift:** удаляет первый элемент и возвращает его.
5. **splice:** добавляет или удаляет элементы по указанному индексу.
6. **sort:** сортирует элементы на месте по заданному критерию.
7. **reverse:** разворачивает порядок элементов.
8. **fill:** заполняет все элементы указанным значением.
9. **copyWithin:** копирует последовательность элементов в целевой индекс того же массива.

---

## Что такое область видимости модуля в JavaScript?

- id: sudheerj-js-475
- tags: javascript, what-is-module-scope-in-javascript
- level: junior

Module scope — возможность ES6 (ES2015) modules: область видимости, привязанная к файлу модуля, изолирующая переменные и функции от глобальной области и других модулей. Переменные и функции модуля по умолчанию приватны и доступны другим модулям только при явном export.

Ключевые характеристики module scope:

1. Переменные модуля видны только внутри него.
2. У каждого модуля своя область верхнего уровня.
3. Переменные и функции нужно явно экспортировать для использования в других модулях.
4. Глобальная область не видит переменные модуля без export/import.
5. Модули всегда выполняются в strict mode.

```
// moduleA.js

// This variable is PRIVATE to moduleA. It's like a tool inside a closed box.
const privateVariable = "I am private";

// This variable is PUBLIC because it's exported. Others can use it when they import moduleA.
export const publicVariable = "I am public";

// PUBLIC function because it's exported. But it can still access privateVariable inside moduleA.
export function publicFunction() {
  console.log(privateVariable); // ✅ This works because we're inside the same module.
  return "Hello from publicFunction!";
}

// moduleB.js

// Importing PUBLIC items from moduleA.
import { publicVariable, publicFunction } from "./moduleA.js";

console.log(publicVariable); // ✅ "I am public" - Works because it's exported.
console.log(publicFunction()); // ✅ "Hello from publicFunction!" - Works as well.

// ❌ This will cause an ERROR because privateVariable was NOT exported from moduleA.
// console.log(privateVariable);   // ❌ ReferenceError: privateVariable is not defined
```

Типичные сценарии и преимущества:

- Инкапсуляция кода модуля
- Защита от загрязнения глобальной области
- Лучшая организация и сопровождение кода
- Явное управление зависимостями
- Защита деталей реализации

---

## Что такое shadowing и illegal shadowing?

- id: sudheerj-js-476
- tags: javascript, what-are-shadowing-and-illegal-shadowing
- level: senior

**Shadowing** и **illegal shadowing** описывают, как имена переменных могут «скрывать» другие во вложенных областях видимости.

 **Shadowing** возникает, когда переменная во внутренней области (функции или блока) имеет то же имя, что и во внешней. Внутренняя переменная затеняет внешнюю — во внутренней области она имеет приоритет.

 Пример: внутреннее `a` в `func()` затеняет внешнее `a`.

      ```javascript
      let a = 10;

      function func() {
        let a = 20; // Shadows the outer 'a'
        console.log(a); // 20
      }

      func();
      console.log(a); // 10
      ```

 **Illegal shadowing** — синтаксическая ошибка при объявлении block-scoped переменной (`let` или `const`) с тем же именем, что у `var` в той же или пересекающейся области.

 Например, объявление block-scoped и function-scoped переменной с одним именем внутри функции вызывает illegal shadowing.

      ```javascript
      function test() {
        var a = 10;
        let a = 20; // SyntaxError: Identifier 'a' has already been declared
      }
      ```
 
 Другой пример: если во внешней области объявлена переменная через `let` или `const`, а во вложенном блоке — через `var` с тем же именем, JavaScript выбрасывает ошибку, хотя `var` function-scoped. Поскольку `var` в блоке пытается перезаписать внешний `let`, возникает конфликт.

      ```javascript
      let a = 10;
      {
        var a = 20; // SyntaxError: Identifier 'a' has already been declared
        console.log(a);
      }
      ```

---

## Почему важно удалять event listeners после использования?

- id: sudheerj-js-477
- tags: javascript, why-is-it-important-to-remove-event-list
- level: senior

В JavaScript нужно удалять event listeners, чтобы избежать memory leaks — особенно в долгоживущих приложениях (SPA) и при работе с фреймворками. Несмотря на garbage collection, утечки возможны, если:

 1. DOM-элемент удалён, но listener всё ещё ссылается на него.
 2. Callback (listener) удерживает ссылку на большой объект или closure, который не собирается.
 3. Глобальные объекты вроде window, document удерживают listeners, пока их не удалят вручную.

 Если добавляете listeners к DOM-элементу, лучше удалять их после использования:

  ```javascript
     const button = document.getElementById("btn");

      function handleClick() {
        console.log("Clicked!");
      }

      button.addEventListener("click", handleClick);

      // Always remove when done
      button.removeEventListener("click", handleClick);
  ```

---

## Что такое structuredClone и как он используется для глубокого копирования объектов?

- id: sudheerj-js-478
- tags: javascript, what-is-structuredclone-and-how-is-it-us
- level: senior

В JavaScript `structuredClone()` — встроенный метод для **глубокого копирования** значения. Он безопасно клонирует вложенные объекты, массивы, Map, Set, Date, TypedArrays и даже циклические ссылки — без общих ссылок с оригиналом. Это предотвращает случайные мутации и полезно для управления состоянием и обработки данных.

 Пример глубокого клонирования вложенного объекта:

        ```javascript
           const originalObject = {
             name: "Deep Copy Test",
             nested: {
            value: 10,
            list: [1, 2, 3]
  },
};

    const deepCopy = structuredClone(originalObject);

    // Modify cloned value
    deepCopy.nested.value = 99;
    deepCopy.nested.list.push(4);
    console.log(originalObject.nested.value); // 10
    console.log(deepCopy.nested.value);       // 99
    console.log(originalObject.nested.list);  // [1, 2, 3]
    console.log(deepCopy.nested.list);        // [1, 2, 3, 4]

---

## В чём разница между const и Object.freeze

- id: sudheerj-js-479
- tags: javascript, what-is-the-difference-between-const-and
- level: junior

Главное различие: `const` относится к **переменным** (привязкам), а `Object.freeze()` — к **значениям** (объектам).

     1. **`const`**: запрещает переназначение идентификатора переменной. Имя всегда указывает на ту же ссылку в памяти. Но если переменная хранит объект или массив, **содержимое** объекта всё ещё можно изменить.
     2. **`Object.freeze()`**: запрещает изменение свойств объекта. Объект становится неизменяемым (нельзя добавлять, удалять или менять свойства), но само переназначение переменной не затрагивается (если только переменная тоже не объявлена с `const`).

     **Пример:**

     ```javascript
       // Case 1: Using const (Reassignment prevented, Mutation allowed)
       const person = { name: "John" };
       person.name = "Doe"; // ✅ Allowed: The object is mutable
       console.log(person.name); // "Doe"

       // person = { name: "Jane" }; // ❌ Error: Assignment to constant variable

       // Case 2: Using Object.freeze (Reassignment allowed, Mutation prevented)
       let profile = { name: "John" };
       Object.freeze(profile);

       profile.name = "Doe"; // ❌ Ignored (or throws TypeError in strict mode)
       console.log(profile.name); // "John"

       profile = { name: "Jane" }; // ✅ Allowed: 'profile' is declared with 'let'
       console.log(profile.name); // "Jane"

---

## Что такое Promise.any и когда его использовать?

- id: sudheerj-js-480
- tags: javascript, what-is-promise-any-and-when-should-it-b
- level: senior

`Promise.any()` — комбинатор Promise из ES2021, принимающий iterable promises и возвращающий promise, который выполняется, как только выполнится любой из входных promises. Он resolve с значением первого успешно выполненного promise.

     **Ключевые характеристики:**

     1. **Побеждает первый успех**: возвращает значение первого fulfilled promise
     2. **Игнорирует rejections**: продолжает ждать, даже если некоторые promises отклонены
     3. **AggregateError**: отклоняется только если отклонены все promises (с AggregateError со всеми причинами)

     **Когда использовать Promise.any():**

     - **Самый быстрый ресурс**: запрос к нескольким зеркалам/CDN — нужен первый успешный ответ
     - **Резервные сервисы**: вызов нескольких redundant API, достаточно одного успеха
     - **Fallback-механизмы**: основной и резервный источник данных

     **Пример:**

     ```javascript
     // Fetching from multiple CDNs - use whichever responds first
     const cdn1 = fetch('https://cdn1.example.com/data.json');
     const cdn2 = fetch('https://cdn2.example.com/data.json');
     const cdn3 = fetch('https://cdn3.example.com/data.json');

     Promise.any([cdn1, cdn2, cdn3])
       .then(response => response.json())
       .then(data => console.log('First successful response:', data))
       .catch(error => {
         // Only if ALL promises reject
         console.error('All CDNs failed:', error.errors);
       });

     // Comparison with other Promise methods:
     const promises = [
       Promise.reject('Error 1'),
       Promise.resolve('Success!'),
       Promise.reject('Error 2')
     ];

     // Promise.any() - Returns first fulfilled promise
     Promise.any(promises)
       .then(value => console.log(value)); // Output: "Success!"

     // Promise.race() - Returns first settled promise (fulfilled or rejected)
     Promise.race(promises)
       .catch(error => console.log(error)); // Output: "Error 1"

     // Promise.all() - Waits for all or fails on first rejection
     Promise.all(promises)
       .catch(error => console.log(error)); // Output: "Error 1"

     // Promise.allSettled() - Waits for all, never rejects
     Promise.allSettled(promises)
       .then(results => console.log(results));
     // Output: [
     //   { status: 'rejected', reason: 'Error 1' },
     //   { status: 'fulfilled', value: 'Success!' },
     //   { status: 'rejected', reason: 'Error 2' }
     // ]
     ```

---

## Что такое BigInt и чем он отличается от Number?

- id: sudheerj-js-481
- tags: javascript, what-is-bigint-and-how-is-it-different-f
- level: senior

`BigInt` — встроенный объект JavaScript (ES2020) для представления целых чисел больше 2^53 - 1 (максимум, который надёжно представляет примитив `Number`).

 **Ключевые различия:**

 | Свойство | Number | BigInt |
 |---------|--------|--------|
 | **Максимальное безопасное целое** | 2^53 - 1 (9,007,199,254,740,991) | Нет теоретического предела |
 | **Синтаксис** | `42` | `42n` или `BigInt(42)` |
 | **Тип** | `"number"` | `"bigint"` |
 | **Дробные числа** | Поддерживаются | Только целые |
 | **Math** | Работает с объектом Math | Нельзя использовать Math |
 | **JSON** | Нативная поддержка | Нет нативной поддержки |
 | **Смешивание типов** | N/A | Нельзя смешивать с Number без явного преобразования |

 **Создание BigInt:**

     ```javascript
     // Using 'n' suffix
     const bigInt1 = 9007199254740991n;
     const bigInt2 = 123456789012345678901234567890n;

     // Using BigInt() function
     const bigInt3 = BigInt("9007199254740991");
     const bigInt4 = BigInt(9007199254740991);

     console.log(typeof bigInt1); // "bigint"
     ```

 **Типичные сценарии:**

     ```javascript
     // 1. Large integer arithmetic
     const largeNumber = 9007199254740992n;
     const result = largeNumber + 1n; // 9007199254740993n

     // Problem with Number:
     console.log(9007199254740992 + 1); // 9007199254740992 (incorrect!)
     console.log(9007199254740992n + 1n); // 9007199254740993n (correct!)

     // 2. High-precision calculations
     const factorial = (n) => {
       if (n === 0n) return 1n;
       return n * factorial(n - 1n);
     };
     console.log(factorial(50n)); // Accurate result for 50!

     // 3. Cryptography and unique identifiers
     const uniqueId = 1234567890123456789012345n;

     // Important: Cannot mix BigInt and Number
     const num = 10;
     const big = 20n;
     // console.log(num + big); // TypeError: Cannot mix BigInt and other types
     console.log(BigInt(num) + big); // 30n (correct)
     console.log(num + Number(big)); // 30 (correct, but loses precision for large values)

     // Comparison works across types
     console.log(10n == 10);  // true
     console.log(10n === 10); // false (different types)
     console.log(10n < 15);   // true
     ```

 **Ограничения:**

     ```javascript
     // No decimal support
     const decimal = 3.5n; // SyntaxError

     // Cannot use with Math object
     Math.sqrt(16n); // TypeError

     // JSON serialization requires custom handling
     const data = { id: 123n };
     JSON.stringify(data); // TypeError: Do not know how to serialize a BigInt

     // Solution for JSON:
     JSON.stringify(data, (key, value) => 
       typeof value === 'bigint' ? value.toString() : value
     );
     ```

---

## Что такое приватные поля класса в JavaScript?

- id: sudheerj-js-482
- tags: javascript, what-are-private-class-fields-in-javascr
- level: senior

Приватные поля класса (ES2022) — свойства, доступные только внутри класса. Они помечаются символом `#` и обеспечивают настоящую инкапсуляцию в классах JavaScript.

 **Ключевые особенности:**

 1. **Настоящая приватность**: нельзя обратиться снаружи класса, даже через bracket notation
 2. **Приватность экземпляра**: у каждого экземпляра свои приватные поля
 3. **Изоляция подклассов**: приватные поля не наследуются и недоступны подклассам
 4. **Жёсткая приватность**: в отличие от конвенции `_privateField`, обеспечивается языком

 **Синтаксис и примеры:**

     ```javascript
     class BankAccount {
       // Private fields (must be declared at class level)
       #balance = 0;
       #accountNumber;
       #pin;

       // Public field
       accountHolder;

       constructor(holder, accountNumber, initialDeposit, pin) {
         this.accountHolder = holder;
         this.#accountNumber = accountNumber;
         this.#balance = initialDeposit;
         this.#pin = pin;
       }

       // Private method
       #validatePin(inputPin) {
         return this.#pin === inputPin;
       }

       // Public methods can access private fields
       deposit(amount) {
         if (amount > 0) {
           this.#balance += amount;
           return true;
         }
         return false;
       }

       withdraw(amount, pin) {
         if (!this.#validatePin(pin)) {
           throw new Error('Invalid PIN');
         }
         if (amount > 0 && amount <= this.#balance) {
           this.#balance -= amount;
           return amount;
         }
         throw new Error('Insufficient funds');
       }

       getBalance(pin) {
         if (!this.#validatePin(pin)) {
           throw new Error('Invalid PIN');
         }
         return this.#balance;
       }

       // Static private fields
       static #bankName = 'SecureBank';
       
       static getBankName() {
         return this.#bankName;
       }
     }

     // Usage
     const account = new BankAccount('Alice', '123456', 1000, '1234');

     account.deposit(500);
     console.log(account.getBalance('1234')); // 1500

     // Attempting to access private fields throws an error
     console.log(account.#balance); // SyntaxError: Private field '#balance' must be declared in an enclosing class
     console.log(account['#balance']); // undefined (bracket notation doesn't work)

     // Even reflection doesn't work
     console.log(Object.keys(account)); // ['accountHolder']
     console.log(Reflect.ownKeys(account)); // Does not include private fields in public APIs
     ```

 **Преимущества перед конвенционной приватностью:**

     ```javascript
     // Old way (convention-based, not truly private)
     class OldAccount {
       constructor(balance) {
         this._balance = balance; // Convention: underscore means "private"
       }

       getBalance() {
         return this._balance;
       }
     }

     const oldAcc = new OldAccount(1000);
     console.log(oldAcc._balance); // 1000 (accessible! Not truly private)
     oldAcc._balance = 999999; // Can be modified from outside

     // New way (truly private)
     class NewAccount {
       #balance;

       constructor(balance) {
         this.#balance = balance;
       }

       getBalance() {
         return this.#balance;
       }
     }

     const newAcc = new NewAccount(1000);
     // console.log(newAcc.#balance); // SyntaxError
     // newAcc.#balance = 999999; // SyntaxError
     ```

 **Private fields и наследование:**

     ```javascript
     class Parent {
       #privateField = 'parent private';

       getPrivate() {
         return this.#privateField;
       }
     }

     class Child extends Parent {
       #privateField = 'child private'; // Different field, doesn't override

       getChildPrivate() {
         return this.#privateField;
       }
     }

     const child = new Child();
     console.log(child.getPrivate()); // 'parent private'
     console.log(child.getChildPrivate()); // 'child private'
     ```

---

## Что делает Array.prototype.at() и зачем он нужен?

- id: sudheerj-js-483
- tags: javascript, what-is-the-array-prototype-at-method-an
- level: junior

Метод `at()` (ES2022) позволяет обращаться к элементам массива по положительным и отрицательным индексам. Это проще и нагляднее для доступа к элементам с конца массива.

 **Синтаксис:**

     ```javascript
     array.at(index)
     ```

 **Ключевые особенности:**

 1. **Отрицательные индексы**: отсчёт с конца массива
 2. **Чище синтаксис**: удобнее традиционных способов доступа к концу массива
 3. **Работает со строками**: доступен и в String.prototype
 4. **Возвращает undefined**: при выходе за границы, как bracket notation

 **Примеры:**

     ```javascript
     const fruits = ['apple', 'banana', 'orange', 'mango', 'grape'];

     // Positive indices (same as bracket notation)
     console.log(fruits.at(0));  // 'apple'
     console.log(fruits.at(2));  // 'orange'
     console.log(fruits[2]);     // 'orange' (equivalent)

     // Negative indices (the game changer!)
     console.log(fruits.at(-1)); // 'grape' (last element)
     console.log(fruits.at(-2)); // 'mango' (second to last)
     console.log(fruits.at(-5)); // 'apple' (first element)

     // Out of bounds
     console.log(fruits.at(10));  // undefined
     console.log(fruits.at(-10)); // undefined

     // Comparison with traditional approaches:
     const arr = [10, 20, 30, 40, 50];

     // Getting last element
     console.log(arr.at(-1));           // 50 ✅ Clean and simple
     console.log(arr[arr.length - 1]);  // 50 ❌ Verbose
     console.log(arr.slice(-1)[0]);     // 50 ❌ Creates new array

     // Getting second to last
     console.log(arr.at(-2));           // 40 ✅ Clean
     console.log(arr[arr.length - 2]);  // 40 ❌ Verbose

     // Dynamic index from the end
     const n = 3;
     console.log(arr.at(-n));           // 30 ✅ Clean
     console.log(arr[arr.length - n]);  // 30 ❌ Verbose
     ```

 **Работает со строками:**

     ```javascript
     const text = 'Hello, World!';

     console.log(text.at(0));   // 'H'
     console.log(text.at(-1));  // '!'
     console.log(text.at(-6));  // 'W'
     ```

 **Реальные сценарии:**

     ```javascript
     // 1. Processing the last few elements
     const scores = [85, 92, 78, 95, 88];
     const lastScore = scores.at(-1);
     const secondLastScore = scores.at(-2);
     console.log(`Last two scores: ${secondLastScore}, ${lastScore}`);

     // 2. Circular/wraparound logic
     function getElement(array, index) {
       // Positive: use directly
       // Negative: count from end
       return array.at(index);
     }

     // 3. Working with dynamic data
     const messages = ['msg1', 'msg2', 'msg3', 'msg4'];
     const latest = messages.at(-1); // Always gets the latest

     // 4. Palindrome checking
     function isPalindrome(str) {
       const len = str.length;
       for (let i = 0; i < len / 2; i++) {
         if (str.at(i) !== str.at(-i - 1)) {
           return false;
         }
       }
       return true;
     }
     console.log(isPalindrome('racecar')); // true

     // 5. Safe access with method chaining
     const data = [1, 2, 3];
     console.log(data.filter(x => x > 1).at(-1)); // 3 (last of filtered results)
     ```

 **Преимущества перед традиционными методами:**

     ```javascript
     const items = ['a', 'b', 'c', 'd', 'e'];

     // Traditional (verbose and error-prone)
     const last = items[items.length - 1];
     const thirdFromEnd = items[items.length - 3];

     // Modern (clean and intuitive)
     const last2 = items.at(-1);
     const thirdFromEnd2 = items.at(-3);

     // Especially useful in expressions
     const result = someFunction() || items.at(-1); // Clean
     const result2 = someFunction() || items[items.length - 1]; // Cluttered
     ```

---

## Что такое top-level await в модулях JavaScript?

- id: sudheerj-js-484
- tags: javascript, what-is-top-level-await-in-javascript-mo
- level: senior

Top-level await (ES2022) позволяет использовать `await` на верхнем уровне ES modules вне async functions. Модули могут вести себя как асинхронные функции.

 **Ключевые характеристики:**

 1. **Только модули**: работает только в ES modules (не в scripts и CommonJS)
 2. **Блокирует выполнение**: граф модулей приостанавливается, пока promise не выполнится
 3. **Без async-обёртки**: не нужно оборачивать await в async function
 4. **Зависимость import**: модули, импортирующие модуль с top-level await, ждут его завершения

 **До top-level await:**

     ```javascript
     // ❌ Old way: Wrapper function required
     // config.js
     let config;

     async function loadConfig() {
       const response = await fetch('/api/config');
       config = await response.json();
     }

     loadConfig(); // Returns a promise, but we can't await here

     export { config }; // config might be undefined when imported!

     // ❌ Or using IIFE (Immediately Invoked Function Expression)
     (async () => {
       const response = await fetch('/api/config');
       const config = await response.json();
       // Now what? How to export?
     })();
     ```

 **С top-level await:**

     ```javascript
     // ✅ New way: Direct top-level await
     // config.js
     const response = await fetch('/api/config');
     const config = await response.json();

     export { config }; // config is guaranteed to be loaded
     ```

 **Практические сценарии:**

     ```javascript
     // 1. Loading configuration before app starts
     // config.js
     const response = await fetch('/api/config');
     export const config = await response.json();

     // 2. Conditional module loading
     // feature.js
     const isDevelopment = process.env.NODE_ENV === 'development';
     const debugModule = isDevelopment 
       ? await import('./debug-tools.js')
       : null;

     export const debug = debugModule?.debug || (() => {});

     // 3. Database connection
     // db.js
     import { MongoClient } from 'mongodb';

     const client = new MongoClient(process.env.DB_URL);
     await client.connect();
     export const db = client.db('myapp');
     console.log('Database connected!');

     // 4. Establishing dependencies
     // auth.js
     const permissions = await fetch('/api/permissions').then(r => r.json());
     export const hasPermission = (user, action) => {
       return permissions[user]?.includes(action) || false;
     };

     // 5. Feature detection
     // capabilities.js
     let wasmSupported = false;
     try {
       await WebAssembly.instantiate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]));
       wasmSupported = true;
     } catch {}

     export { wasmSupported };
     ```

 **Блокировка import модулей:**

     ```javascript
     // slow-module.js
     console.log('Starting slow module');
     await new Promise(resolve => setTimeout(resolve, 3000));
     console.log('Slow module ready');
     export const data = 'Loaded!';

     // main.js
     console.log('Before import');
     import { data } from './slow-module.js'; // Waits for top-level await
     console.log('After import:', data);

     // Console output:
     // "Before import"
     // "Starting slow module"
     // ... 3 second pause ...
     // "Slow module ready"
     // "After import: Loaded!"
     ```

 **Порядок выполнения нескольких модулей:**

     ```javascript
     // a.js
     console.log('A: start');
     await new Promise(r => setTimeout(r, 100));
     console.log('A: end');
     export const a = 'A';

     // b.js
     console.log('B: start');
     import { a } from './a.js';
     console.log('B: got', a);
     export const b = 'B';

     // main.js
     console.log('Main: start');
     import { b } from './b.js';
     import { a } from './a.js';
     console.log('Main:', a, b);

     // Output:
     // "A: start"
     // (100ms pause)
     // "A: end"
     // "B: start"
     // "B: got A"
     // "Main: start"
     // "Main: A B"
     ```

 **Обработка ошибок:**

     ```javascript
     // data-loader.js
     let data;
     try {
       const response = await fetch('/api/data');
       if (!response.ok) throw new Error('Failed to fetch');
       data = await response.json();
     } catch (error) {
       console.error('Failed to load data:', error);
       data = { default: true }; // Fallback data
     }

     export { data };
     ```

 **Важные соображения:**

 1. **Производительность**: top-level await блокирует весь граф модулей — используйте умеренно
 2. **Влияние ошибок**: необработанный reject top-level await может помешать загрузке модуля
 3. **Не для scripts**: работает только в ES modules (файлы с `type="module"` или расширением `.mjs`)
 4. **Циклические зависимости**: осторожно с circular imports при top-level await

     ```javascript
     // ❌ Don't do this - blocks everything
     await new Promise(r => setTimeout(r, 10000)); // 10 second delay!

     // ✅ Better approach for initialization
     const dataPromise = fetch('/api/data').then(r => r.json());
     export const getData = () => dataPromise; // Let consumers decide when to await
     ```

---

## Для чего нужны WeakRef и FinalizationRegistry?

- id: sudheerj-js-485
- tags: javascript, what-are-weakref-and-finalizationregistr
- level: senior

`WeakRef` и `FinalizationRegistry` — продвинутые возможности (ES2021) для управления памятью и жизненным циклом объектов в JavaScript. Они дают низкоуровневый контроль над garbage collection.

 **WeakRef (слабая ссылка):**

 `WeakRef` создаёт слабую ссылку на объект: она не мешает сборщику мусора удалить объект. В отличие от обычных ссылок, WeakRef не удерживает объект в памяти.

 **Синтаксис:**

     ```javascript
     const weakRef = new WeakRef(targetObject);
     const obj = weakRef.deref(); // Get the object (or undefined if collected)
     ```

 **Примеры WeakRef:**

     ```javascript
     // Creating a weak reference
     let obj = { name: 'Important Data', value: 42 };
     const weakRef = new WeakRef(obj);

     // Access the object
     console.log(weakRef.deref()); // { name: 'Important Data', value: 42 }

     // Remove strong reference
     obj = null;

     // At some point, after garbage collection
     console.log(weakRef.deref()); // undefined (object was collected)

     // Practical use: Caching without memory leaks
     class ImageCache {
       #cache = new Map();

       getImage(url) {
         const weakRef = this.#cache.get(url);
         if (weakRef) {
           const image = weakRef.deref();
           if (image) {
             console.log('Cache hit!');
             return image;
           }
         }

         // Load image if not in cache or was collected
         console.log('Cache miss, loading...');
         const newImage = this.loadImage(url);
         this.#cache.set(url, new WeakRef(newImage));
         return newImage;
       }

       loadImage(url) {
         // Simulate loading
         return { url, data: `Image data for ${url}` };
       }
     }

     const cache = new ImageCache();
     const img1 = cache.getImage('photo.jpg'); // Cache miss
     const img2 = cache.getImage('photo.jpg'); // Cache hit!
     ```

 **FinalizationRegistry:**

 `FinalizationRegistry` позволяет регистрировать callbacks, выполняемые после сборки объектов мусором. Это даёт возможность очистки, когда объекты больше не нужны.

 **Синтаксис:**

     ```javascript
     const registry = new FinalizationRegistry((heldValue) => {
       // Cleanup callback when object is garbage collected
       console.log('Cleaning up:', heldValue);
     });

     registry.register(targetObject, heldValue, unregisterToken);
     ```

 **Примеры FinalizationRegistry:**

     ```javascript
     // Basic usage
     const registry = new FinalizationRegistry((filename) => {
       console.log(`File ${filename} can be deleted - object was collected`);
       // Perform cleanup: close file handles, free resources, etc.
     });

     let fileObject = { name: 'temp.txt', handle: 'handle123' };
     registry.register(fileObject, 'temp.txt');

     // When fileObject is garbage collected, the callback runs
     fileObject = null; // Remove strong reference

     // Real-world example: Resource management
     class FileManager {
       #registry = new FinalizationRegistry((filepath) => {
         this.#closeFile(filepath);
       });

       #openFiles = new Map();

       openFile(filepath) {
         const handle = this.#actuallyOpenFile(filepath);
         const file = { filepath, handle };
         
         this.#openFiles.set(filepath, handle);
         this.#registry.register(file, filepath);
         
         return file;
       }

       #actuallyOpenFile(filepath) {
         console.log(`Opening ${filepath}`);
         return { /* file handle */ };
       }

       #closeFile(filepath) {
         const handle = this.#openFiles.get(filepath);
         if (handle) {
           console.log(`Auto-closing ${filepath}`);
           // Close file handle
           this.#openFiles.delete(filepath);
         }
       }
     }

     // Database connection pooling
     class ConnectionPool {
       #registry = new FinalizationRegistry((connectionId) => {
         console.log(`Connection ${connectionId} released`);
         this.#releaseConnection(connectionId);
       });

       #connections = new Map();

       getConnection() {
         const connectionId = Math.random().toString(36);
         const connection = { id: connectionId, query: () => {} };
         
         this.#connections.set(connectionId, connection);
         this.#registry.register(connection, connectionId);
         
         return connection;
       }

       #releaseConnection(connectionId) {
         this.#connections.delete(connectionId);
         // Return connection to pool
       }
     }

     // Using unregister token to prevent cleanup
     const cleanupRegistry = new FinalizationRegistry((msg) => {
       console.log('Cleanup:', msg);
     });

     let importantObj = { data: 'important' };
     const token = {}; // Unregister token

     cleanupRegistry.register(importantObj, 'important data', token);

     // Later, if you want to prevent cleanup
     cleanupRegistry.unregister(token); // Callback won't run even after GC
     ```

 **Комбинированный пример — кэш с очисткой:**

     ```javascript
     class SmartCache {
       #cache = new Map();
       #registry = new FinalizationRegistry((key) => {
         console.log(`Removing cache entry: ${key}`);
         this.#cache.delete(key);
       });

       set(key, value) {
         const weakRef = new WeakRef(value);
         this.#cache.set(key, weakRef);
         this.#registry.register(value, key, weakRef);
       }

       get(key) {
         const weakRef = this.#cache.get(key);
         if (!weakRef) return undefined;

         const value = weakRef.deref();
         if (value === undefined) {
           // Object was collected, clean up map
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
     
     data = null; // Remove strong reference
     // After GC, cache entry is automatically cleaned up
     ```

 **Важные оговорки:**

 1. **Недетерминированность**: момент garbage collection непредсказуем
 2. **Без гарантий**: callback финализации может не выполниться (например, при завершении процесса)
 3. **Производительность**: продвинутые возможности — только при необходимости
 4. **Не злоупотреблять**: обычные паттерны JavaScript обычно лучше
 5. **Не для критичной логики**: не полагайтесь на финализацию в бизнес-логике

 **Когда использовать:**

 - ✅ Кэширование больших объектов, которые можно пересоздать
 - ✅ Управление нативными ресурсами (file handles, sockets)
 - ✅ Автоматическая очистка внешних ресурсов
 - ✅ Приложения, чувствительные к памяти
 - ❌ Не для обычного управления жизненным циклом объектов
 - ❌ Не для критичной очистки (используйте явную очистку)

---

## Что такое логические операторы присваивания?

- id: sudheerj-js-486
- tags: javascript, what-are-logical-assignment-operators
- level: senior

Логические операторы присваивания (ES2021) объединяют логические операции (`&&`, `||`, `??`) с присваиванием (`=`). Они дают краткий способ присвоить значение по логическому условию.

 **Три оператора:**

 1. **`&&=`** — логическое И с присваиванием
 2. **`||=`** — логическое ИЛИ с присваиванием
 3. **`??=`** — nullish coalescing с присваиванием

 **Логическое И с присваиванием (&&=):**

 Присваивает правую часть только если левая — truthy.

     ```javascript
     // Syntax: x &&= y
     // Equivalent to: x && (x = y)
     // or: if (x) { x = y; }

     let user = { name: 'Alice', admin: true };

     // Traditional approach
     if (user.admin) {
       user.admin = 'super';
     }

     // With &&=
     user.admin &&= 'super';
     console.log(user.admin); // 'super'

     let guest = { name: 'Bob', admin: false };
     guest.admin &&= 'super';
     console.log(guest.admin); // false (unchanged, because falsy)

     // Practical example: Conditional transformation
     const data = {
       username: 'john_doe',
       email: 'JOHN@EXAMPLE.COM'
     };

     // Normalize email only if it exists
     data.email &&= data.email.toLowerCase();
     console.log(data.email); // 'john@example.com'

     // Use case: Applying transformations
     const product = { name: 'Widget', price: 29.99 };
     product.price &&= product.price * 1.1; // Apply 10% increase
     console.log(product.price); // 32.989
     ```

 **Логическое ИЛИ с присваиванием (||=):**

 Присваивает правую часть только если левая — falsy.

     ```javascript
     // Syntax: x ||= y
     // Equivalent to: x || (x = y)
     // or: if (!x) { x = y; }

     let config = { timeout: 0 };

     // Traditional approach
     if (!config.timeout) {
       config.timeout = 3000;
     }

     // With ||=
     config.timeout ||= 3000;
     console.log(config.timeout); // 3000

     // Setting default values
     let options = {};
     options.theme ||= 'dark';
     options.lang ||= 'en';
     options.debug ||= false;

     console.log(options); // { theme: 'dark', lang: 'en', debug: false }

     // Practical example: Form defaults
     function processForm(formData) {
       formData.country ||= 'USA';
       formData.newsletter ||= false;
       formData.age ||= 18;
       return formData;
     }

     console.log(processForm({ name: 'Alice' }));
     // { name: 'Alice', country: 'USA', newsletter: false, age: 18 }

     // Use case: Lazy initialization
     class Calculator {
       #cache;

       compute(x) {
         this.#cache ||= new Map(); // Initialize only once
         
         if (!this.#cache.has(x)) {
           this.#cache.set(x, x * x);
         }
         return this.#cache.get(x);
       }
     }
     ```

 **Nullish coalescing с присваиванием (??=):**

 Присваивает правую часть только если левая — `null` или `undefined` (nullish).

     ```javascript
     // Syntax: x ??= y
     // Equivalent to: x ?? (x = y)
     // or: if (x === null || x === undefined) { x = y; }

     let settings = { volume: 0, brightness: null };

     // Traditional approach
     if (settings.brightness === null || settings.brightness === undefined) {
       settings.brightness = 50;
     }

     // With ??=
     settings.volume ??= 50;      // Unchanged (0 is not nullish)
     settings.brightness ??= 50;  // Changed (null is nullish)

     console.log(settings); // { volume: 0, brightness: 50 }

     // Key difference from ||=
     let data = {
       count: 0,
       active: false,
       name: ''
     };

     // With ||= (treats falsy values as missing)
     let copy1 = { ...data };
     copy1.count ||= 10;    // Changes to 10 (0 is falsy)
     copy1.active ||= true; // Changes to true (false is falsy)
     copy1.name ||= 'Unknown'; // Changes to 'Unknown' ('' is falsy)

     // With ??= (only treats null/undefined as missing)
     let copy2 = { ...data };
     copy2.count ??= 10;    // Stays 0 (not nullish)
     copy2.active ??= true; // Stays false (not nullish)
     copy2.name ??= 'Unknown'; // Stays '' (not nullish)

     console.log(copy1); // { count: 10, active: true, name: 'Unknown' }
     console.log(copy2); // { count: 0, active: false, name: '' }

     // Practical example: API defaults
     function fetchUser(userId, options = {}) {
       options.cache ??= true;
       options.timeout ??= 5000;
       options.retries ??= 3;
       // Note: Won't override if explicitly set to 0 or false
       
       console.log('Fetching with options:', options);
     }

     fetchUser(1, { cache: false }); 
     // { cache: false, timeout: 5000, retries: 3 }
     // cache stays false (not nullish)
     ```

 **Сравнительная таблица:**

     ```javascript
     let obj = { a: 0, b: false, c: '', d: null, e: undefined };

     // &&= (assigns if truthy)
     obj.a &&= 100; // Unchanged (0 is falsy)
     obj.b &&= 100; // Unchanged (false is falsy)
     obj.c &&= 100; // Unchanged ('' is falsy)

     // ||= (assigns if falsy)
     obj.a ||= 100; // Changes to 100
     obj.b ||= 100; // Changes to 100
     obj.c ||= 100; // Changes to 100

     // ??= (assigns if nullish)
     obj.a ??= 100; // Unchanged (0 is not nullish)
     obj.b ??= 100; // Unchanged (false is not nullish)
     obj.c ??= 100; // Unchanged ('' is not nullish)
     obj.d ??= 100; // Changes to 100 (null is nullish)
     obj.e ??= 100; // Changes to 100 (undefined is nullish)
     ```

 **Реальные примеры:**

     ```javascript
     // 1. Component state management
     class Component {
       state = {};

       setState(newState) {
         // Merge with defaults
         newState.loading ??= false;
         newState.error ??= null;
         newState.data ??= [];
         this.state = { ...this.state, ...newState };
       }
     }

     // 2. Configuration merging
     function createConfig(userConfig) {
       const config = { ...userConfig };
       config.env ??= 'production';
       config.debug ??= false;
       config.port ??= 3000;
       config.host ??= 'localhost';
       return config;
     }

     // 3. Memoization
     const memoize = (fn) => {
       const cache = new Map();
       return (arg) => {
         cache.has(arg) ||= cache.set(arg, fn(arg));
         return cache.get(arg);
       };
     };

     // 4. Safe property updates
     function updateUser(user, updates) {
       user.lastModified &&= new Date(); // Only if already has lastModified
       user.email ??= updates.email;      // Only if email is missing
       user.role ||= 'user';              // Only if role is falsy
       return user;
     }
     ```

 **Преимущества:**

 1. **Краткость**: короче традиционных if
 2. **Читаемость**: ясно выражает намерение «присвоить при условии»
 3. **Безопасность**: избегает лишних присваиваний и побочных эффектов
 4. **Производительность**: правая часть вычисляется только при необходимости

---

## Что такое Temporal API и почему он предлагается вместо Date?

- id: sudheerj-js-487
- tags: javascript, what-is-the-temporal-api-and-why-is-it-p
- level: senior

Temporal API — современное предложение (Stage 3) на замену проблемному объекту `Date` в JavaScript. Оно даёт более удобный способ работы с датами и временем.

 **Проблемы Date:**

     ```javascript
     // 1. Months are 0-indexed (January = 0, December = 11)
     const date1 = new Date(2024, 0, 15); // January 15, 2024 (confusing!)
     const date2 = new Date(2024, 12, 15); // Actually January 15, 2025 (overflow!)

     // 2. Mutable (can lead to bugs)
     const original = new Date('2024-01-15');
     const modified = original;
     modified.setMonth(5);
     console.log(original); // Also changed! (unexpected)

     // 3. Time zone confusion
     const date3 = new Date('2024-01-15'); // Interprets as UTC
     const date4 = new Date('2024-01-15T00:00:00'); // Interprets as local time!

     // 4. Poor API design
     date1.getYear(); // Returns 124 (not 2024!) - deprecated
     date1.getFullYear(); // Returns 2024 (correct, but confusing naming)

     // 5. No support for different calendar systems
     // Can't work with Islamic, Hebrew, Chinese calendars, etc.

     // 6. Limited date arithmetic
     // Adding months is problematic
     const jan31 = new Date(2024, 0, 31);
     jan31.setMonth(jan31.getMonth() + 1); // Feb 31 -> Mar 2 (unexpected!)
     ```

 **Типы Temporal API:**

 Temporal API предоставляет несколько специализированных типов:

 1. **`Temporal.PlainDate`** — дата без времени (дни рождения, праздники)
 2. **`Temporal.PlainTime`** — время без даты (ежедневный будильник)
 3. **`Temporal.PlainDateTime`** — дата и время без time zone
 4. **`Temporal.ZonedDateTime`** — дата, время и time zone
 5. **`Temporal.Instant`** — точный момент времени (как timestamp)
 6. **`Temporal.Duration`** — длительность
 7. **`Temporal.PlainYearMonth`** — год и месяц (срок карты)
 8. **`Temporal.PlainMonthDay`** — месяц и день (ежегодная годовщина)

 **Базовые примеры:**

     ```javascript
     // 1. Creating dates (intuitive month numbering!)
     const date = Temporal.PlainDate.from('2024-01-15');
     const date2 = Temporal.PlainDate.from({ year: 2024, month: 1, day: 15 });

     console.log(date.toString()); // "2024-01-15"
     console.log(date.month); // 1 (January is 1, not 0!)

     // 2. Immutable (returns new instance)
     const original = Temporal.PlainDate.from('2024-01-15');
     const modified = original.add({ months: 1 });

     console.log(original.toString()); // "2024-01-15" (unchanged)
     console.log(modified.toString()); // "2024-02-15" (new instance)

     // 3. Time zones (explicit and clear)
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

     // Convert to different time zone
     const tokyo = zonedDateTime.withTimeZone('Asia/Tokyo');
     console.log(tokyo.toString());
     // "2024-01-16T00:30:00+09:00[Asia/Tokyo]"

     // 4. Date arithmetic (smart handling)
     const jan31 = Temporal.PlainDate.from('2024-01-31');
     const nextMonth = jan31.add({ months: 1 });
     console.log(nextMonth.toString()); // "2024-02-29" (handles leap year!)

     // Different overflow strategies
     const constrain = jan31.add({ months: 1 }, { overflow: 'constrain' });
     console.log(constrain.toString()); // "2024-02-29"

     const reject = jan31.add({ months: 1 }, { overflow: 'reject' });
     // Throws RangeError: date doesn't exist

     // 5. Duration calculations
     const start = Temporal.PlainDate.from('2024-01-15');
     const end = Temporal.PlainDate.from('2024-03-20');
     const duration = start.until(end);

     console.log(duration.toString()); // "P2M5D" (2 months, 5 days)
     console.log(duration.total({ unit: 'days' })); // 65
     ```

 **Практические сценарии:**

     ```javascript
     // 1. Birthday calculator
     function getAge(birthDate) {
       const today = Temporal.Now.plainDateISO();
       const birth = Temporal.PlainDate.from(birthDate);
       const age = birth.until(today, { largestUnit: 'years' });
       return age.years;
     }

     console.log(getAge('1990-05-15')); // Current age

     // 2. Business days calculation
     function addBusinessDays(date, days) {
       let current = Temporal.PlainDate.from(date);
       let remaining = days;

       while (remaining > 0) {
         current = current.add({ days: 1 });
         const dayOfWeek = current.dayOfWeek;
         if (dayOfWeek !== 6 && dayOfWeek !== 7) { // Not weekend
           remaining--;
         }
       }

       return current;
     }

     console.log(addBusinessDays('2024-01-15', 5).toString());

     // 3. Meeting scheduler (with time zones)
     function scheduleMeeting(localTime, attendeeTimeZones) {
       const meeting = Temporal.ZonedDateTime.from(localTime);
       
       return attendeeTimeZones.map(tz => ({
         timeZone: tz,
         time: meeting.withTimeZone(tz).toString()
       }));
     }

     const times = scheduleMeeting(
       '2024-01-15T14:00:00[America/New_York]',
       ['America/Los_Angeles', 'Europe/London', 'Asia/Tokyo']
     );

     console.log(times);
     // [
     //   { timeZone: 'America/Los_Angeles', time: '2024-01-15T11:00:00-08:00[America/Los_Angeles]' },
     //   { timeZone: 'Europe/London', time: '2024-01-15T19:00:00+00:00[Europe/London]' },
     //   { timeZone: 'Asia/Tokyo', time: '2024-01-16T04:00:00+09:00[Asia/Tokyo]' }
     // ]

     // 4. Recurring events
     function getNextOccurrence(monthDay, fromDate) {
       const target = Temporal.PlainMonthDay.from(monthDay);
       const current = Temporal.PlainDate.from(fromDate);
       
       let next = target.toPlainDate({ year: current.year });
       if (Temporal.PlainDate.compare(next, current) <= 0) {
         next = target.toPlainDate({ year: current.year + 1 });
       }
       
       return next;
     }

     console.log(getNextOccurrence('12-25', '2024-01-15').toString());
     // "2024-12-25" (next Christmas)

     // 5. Duration formatting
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

     // 6. Calendar systems
     const gregorian = Temporal.PlainDate.from('2024-01-15');
     const islamic = gregorian.withCalendar('islamic');
     const hebrew = gregorian.withCalendar('hebrew');

     console.log(gregorian.toString()); // "2024-01-15"
     console.log(islamic.toString()); // "1445-07-04[u-ca=islamic]"
     console.log(hebrew.toString()); // "5784-10-04[u-ca=hebrew]"
     ```

 **Сравнение с Date:**

     ```javascript
     // Date (old way)
     const date = new Date();
     date.setMonth(date.getMonth() + 1); // Mutates original

     // Temporal (new way)
     const temporal = Temporal.Now.plainDateISO();
     const next = temporal.add({ months: 1 }); // Immutable

     // Time zone conversions
     // Date: Complex and error-prone
     const dateNY = new Date('2024-01-15T10:00:00');
     const dateUTC = new Date(dateNY.toISOString());
     // Messy and unreliable

     // Temporal: Clear and explicit
     const temporalNY = Temporal.ZonedDateTime.from({
       timeZone: 'America/New_York',
       year: 2024, month: 1, day: 15,
       hour: 10, minute: 0
     });
     const temporalUTC = temporalNY.withTimeZone('UTC');
     ```

 **Текущий статус и использование:**

     ```javascript
     // As of 2026, Temporal is Stage 3 (not yet in browsers by default)
     // Use with a polyfill:
     // npm install @js-temporal/polyfill

     import { Temporal } from '@js-temporal/polyfill';

     // Or use in browsers with feature detection:
     if (typeof Temporal === 'undefined') {
       // Fall back to Date or load polyfill
       console.warn('Temporal not supported, using Date');
     } else {
       // Use Temporal
       const date = Temporal.Now.plainDateISO();
     }
     ```

 **Преимущества Temporal:**

 1. ✅ **Immutable**: безопаснее и предсказуемее
 2. ✅ **Intuitive API**: месяцы с 1, а не с 0
 3. ✅ **Time Zone Aware**: полноценная поддержка time zone
 4. ✅ **Type Safe**: разные типы для разных задач
 5. ✅ **Calendar Support**: работа с негригорианскими календарями
 6. ✅ **Better Arithmetic**: умные вычисления с датами
 7. ✅ **ISO 8601**: нативная поддержка стандартного формата даты
 8. ✅ **No Legacy Baggage**: чистый современный дизайн

---

## В чём разница между циклом for и forEach

- id: sudheerj-js-488
- tags: javascript, what-is-the-difference-between-for-loop-
- level: junior

Оба используются для итерации по массивам, но отличаются производительностью, гибкостью и назначением.

 Цикл `for` — базовый оператор JavaScript с полным контролем итерации:
      ```javascript
      const arr = [1, 2, 3];
      for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
      }
      ```

 `forEach` — метод массива из ES5, принимающий callback и вызывающий его для каждого элемента:

      ```javascript
      const arr = [1, 2, 3];
      arr.forEach((num) => console.log(num));
      ```

 **Почему `for` быстрее?**

 У `forEach` на каждой итерации два источника накладных расходов: вызов callback через `.call()` и проверка пустых слотов (`i in this`) даже в плотном массиве. Цикл `for` этого не делает, и движки вроде V8 сильно оптимизируют простой счётчик.

 **Зачем создали `forEach`?**

 Для читаемости. Классический `for (let i = 0; i < arr.length; i++)` шумный — нужны счётчик, условие и инкремент. `forEach` скрывает механику и фокусирует на элементе. Стрелочные функции упростили код ещё сильнее и сделали параметр `thisArg` почти ненужным.

 **Когда что использовать:**
      ```javascript
      // Use forEach — simple iterations where readability matters
      arr.forEach((num) => console.log(num));

      // Use for loop — when you need break, continue, or max performance
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) break; // impossible with forEach
      }
      ```

 **Примечание:** цикл `for` строго мощнее — всё, что делает `forEach`, может `for`, но не наоборот.

---

## Что такое Symbol и где они применяются?

- id: sudheerj-js-489
- tags: javascript, what-are-symbols-and-what-are-their-use-
- level: junior

Symbol — примитивный тип из ES6, создающий уникальные неизменяемые значения. Каждый Symbol уникален, даже при одинаковом описании.

     ```javascript
     const sym1 = Symbol('description');
     const sym2 = Symbol('description');
     console.log(sym1 === sym2); // false
     ```

 **Типичные сценарии:**

 1. **Уникальные ключи свойств:**
        ```javascript
        const id = Symbol('id');
        const obj = {
          [id]: 12345,
          name: 'John'
        };
        console.log(obj[id]); // 12345
        ```

 2. **Предотвращение коллизий имён свойств:**
        ```javascript
        const myLib = {
          [Symbol('internal')]: 'private data',
          publicMethod() {}
        };
        ```

 3. **Well-known symbols (Symbol.iterator, Symbol.toStringTag и др.):**
        ```javascript
        class Collection {
          *[Symbol.iterator]() {
            yield 1;
            yield 2;
          }
        }
        ```

 **Примечание:** свойства Symbol не перечисляются в `for...in` и `Object.keys()`, что удобно для метаданных и внутренних свойств.

---

## В чём разница между Object.create() и Object.assign()?

- id: sudheerj-js-490
- tags: javascript, what-is-the-difference-between-object-cr
- level: junior

`Object.create()` и `Object.assign()` решают совершенно разные задачи:

 **Object.create()** создаёт новый объект с указанным прототипом:
     ```javascript
     const proto = { greet() { console.log('Hello'); } };
     const obj = Object.create(proto);
     obj.greet(); // 'Hello'
     console.log(Object.getPrototypeOf(obj) === proto); // true
     ```

 **Object.assign()** копирует свойства из исходных объектов в целевой:
     ```javascript
     const target = { a: 1 };
     const source = { b: 2, c: 3 };
     Object.assign(target, source);
     console.log(target); // { a: 1, b: 2, c: 3 }
     ```

 **Ключевые различия:**

 | Object.create() | Object.assign() |
 |----------------|-----------------|
 | Создаёт новый объект | Изменяет существующий |
 | Задаёт цепочку прототипов | Копирует собственные свойства |
 | Для наследования | Для композиции/слияния |
 | Возвращает новый объект | Возвращает изменённый target |

     ```javascript
     // Object.create with properties
     const obj1 = Object.create(proto, {
       name: { value: 'John', writable: true }
     });

     // Object.assign with multiple sources
     const merged = Object.assign({}, source1, source2, source3);
     ```

---

## Что такое генераторные функции и как они работают?

- id: sudheerj-js-491
- tags: javascript, what-are-generator-functions-and-how-do-
- level: senior

Генераторные функции — особые функции, которые могут приостанавливать выполнение и продолжать позже, выдавая последовательность значений со временем, а не вычисляя всё сразу.

     ```javascript
     function* numberGenerator() {
       yield 1;
       yield 2;
       yield 3;
     }

     const gen = numberGenerator();
     console.log(gen.next()); // { value: 1, done: false }
     console.log(gen.next()); // { value: 2, done: false }
     console.log(gen.next()); // { value: 3, done: false }
     console.log(gen.next()); // { value: undefined, done: true }
     ```

 **Ключевые особенности:**

 1. **Ленивое вычисление (lazy evaluation):**
        ```javascript
        function* infiniteSequence() {
          let i = 0;
          while (true) {
            yield i++;
          }
        }
        ```

 2. **Двусторонняя связь (two-way communication):**
        ```javascript
        function* twoWay() {
          const x = yield 'First';
          yield `Got: ${x}`;
        }

        const gen = twoWay();
        console.log(gen.next());      // { value: 'First', done: false }
        console.log(gen.next('data')); // { value: 'Got: data', done: false }
        ```

 3. **Делегирование другим генераторам:**
        ```javascript
        function* gen1() { yield 1; yield 2; }
        function* gen2() {
          yield* gen1();
          yield 3;
        }
        ```

 **Практическое применение:** итерация больших наборов данных, пользовательские итераторы, управление async-потоками (сейчас чаще async/await).

---

## Что такое Reflect API и когда его использовать?

- id: sudheerj-js-492
- tags: javascript, what-is-the-reflect-api-and-when-should-
- level: senior

Reflect API — встроенный объект с методами для перехватываемых операций JavaScript. Он дублирует многие методы Object с улучшениями.

     ```javascript
     const obj = { name: 'John', age: 30 };

     // Setting properties
     Reflect.set(obj, 'city', 'New York');

     // Getting properties
     console.log(Reflect.get(obj, 'name')); // 'John'

     // Checking property existence
     console.log(Reflect.has(obj, 'age')); // true

     // Deleting properties
     Reflect.deleteProperty(obj, 'age');
     ```

 **Преимущества перед методами Object:**

 1. **Возвращает boolean об успехе/неудаче:**
        ```javascript
        // Object.defineProperty throws on failure
        try {
          Object.defineProperty(obj, 'prop', { value: 1 });
        } catch (e) {}

        // Reflect.defineProperty returns boolean
        const success = Reflect.defineProperty(obj, 'prop', { value: 1 });
        ```

 2. **Хорошо работает с Proxy traps:**
        ```javascript
        const handler = {
          set(target, prop, value, receiver) {
            console.log(`Setting ${prop} to ${value}`);
            return Reflect.set(target, prop, value, receiver);
          }
        };

        const proxy = new Proxy({}, handler);
        proxy.name = 'John'; // Logs: Setting name to John
        ```

 3. **Упрощает Function.prototype.apply:**
        ```javascript
        // Old way
        Function.prototype.apply.call(Math.max, null, [1, 2, 3]);

        // Reflect way
        Reflect.apply(Math.max, null, [1, 2, 3]); // 3
        ```

---

## Как JavaScript обрабатывает проблемы точности чисел с плавающей точкой?

- id: sudheerj-js-493
- tags: javascript, how-does-javascript-handle-floating-poin
- level: senior

JavaScript использует формат IEEE 754 double-precision (64-bit), что может вызывать проблемы точности с десятичными числами.

     ```javascript
     console.log(0.1 + 0.2); // 0.30000000000000004
     console.log(0.1 + 0.2 === 0.3); // false
     ```

 **Решения:**

 1. **Сравнение через epsilon:**
        ```javascript
        function areEqual(a, b) {
          return Math.abs(a - b) < Number.EPSILON;
        }
        console.log(areEqual(0.1 + 0.2, 0.3)); // true
        ```

 2. **Округление до фиксированного числа знаков:**
        ```javascript
        const result = Math.round((0.1 + 0.2) * 100) / 100; // 0.3
        ```

 3. **Использование toFixed() или toPrecision():**
        ```javascript
        const sum = (0.1 + 0.2).toFixed(2); // "0.30"
        const num = parseFloat(sum); // 0.3
        ```

 4. **Работа с целыми числами (центы вместо долларов):**
        ```javascript
        const price1 = 10; // $0.10 as 10 cents
        const price2 = 20; // $0.20 as 20 cents
        const total = price1 + price2; // 30 cents
        const dollars = total / 100; // $0.30
        ```

 5. **Библиотеки для точных вычислений:**
        ```javascript
        // decimal.js, big.js, or bignumber.js
        const Decimal = require('decimal.js');
        const result = new Decimal(0.1).plus(0.2); // 0.3
        ```

---

## Что такое tagged template literals и где они применяются?

- id: sudheerj-js-494
- tags: javascript, what-are-tagged-template-literals-and-th
- level: senior

Tagged template literals позволяют разбирать template literals функцией, давая полный контроль над интерполяцией.

     ```javascript
     function tag(strings, ...values) {
       console.log(strings); // Array of string literals
       console.log(values);  // Array of interpolated values
       return 'processed';
     }

     const name = 'John';
     const age = 30;
     const result = tag`Hello ${name}, you are ${age} years old`;
     // strings: ['Hello ', ', you are ', ' years old']
     // values: ['John', 30]
     ```

 **Практические сценарии:**

 1. **Экранирование HTML для безопасности:**
        ```javascript
        function html(strings, ...values) {
          return strings.reduce((result, str, i) => {
            const value = values[i - 1];
            const escaped = String(value)
              .replace(/&/g, '&amp;')
              .replace(/</g, '<')
              .replace(/>/g, '>');
            return result + escaped + str;
          });
        }

        const userInput = '<script>alert("XSS")</script>';
        const safe = html`<div>${userInput}</div>`;
        ```

 2. **Интернационализация (i18n):**
        ```javascript
        function i18n(strings, ...values) {
          // Look up translation for the template
          return translate(strings, values);
        }

        const greeting = i18n`Hello ${userName}!`;
        ```

 3. **Построение SQL-запросов:**
        ```javascript
        function sql(strings, ...values) {
          // Safely escape values to prevent SQL injection
          return {
            text: strings.reduce((query, str, i) => 
              query + str + (i < values.length ? `$${i + 1}` : ''),
            ''),
            values: values
          };
        }

        const query = sql`SELECT * FROM users WHERE id = ${userId}`;
        ```

 4. **Styled-components (CSS-in-JS):**
        ```javascript
        const Button = styled.button`
          background: ${props => props.primary ? 'blue' : 'white'};
          color: ${props => props.primary ? 'white' : 'blue'};
        `;
        ```

---

## В чём разница между Object.keys(), Object.values() и Object.entries()?

- id: sudheerj-js-495
- tags: javascript, what-is-the-difference-between-object-ke
- level: junior

Эти три метода извлекают разные части собственных перечисляемых свойств объекта:

     ```javascript
     const person = {
       name: 'John',
       age: 30,
       city: 'New York'
     };

     // Object.keys() - returns array of property names
     console.log(Object.keys(person));
     // ['name', 'age', 'city']

     // Object.values() - returns array of property values
     console.log(Object.values(person));
     // ['John', 30, 'New York']

     // Object.entries() - returns array of [key, value] pairs
     console.log(Object.entries(person));
     // [['name', 'John'], ['age', 30], ['city', 'New York']]
     ```

 **Типичные сценарии:**

 1. **Object.keys() для итерации:**
        ```javascript
        Object.keys(person).forEach(key => {
          console.log(`${key}: ${person[key]}`);
        });
        ```

 2. **Object.values() для обработки значений:**
        ```javascript
        const sum = Object.values({ a: 1, b: 2, c: 3 })
          .reduce((acc, val) => acc + val, 0); // 6
        ```

 3. **Object.entries() для преобразования в Map:**
        ```javascript
        const map = new Map(Object.entries(person));
        
        // Or converting back from Map to Object
        const obj = Object.fromEntries(map);
        ```

 4. **Object.entries() для фильтрации:**
        ```javascript
        const filtered = Object.fromEntries(
          Object.entries(person).filter(([key, value]) => 
            typeof value === 'string'
          )
        );
        ```

 **Примечание:** все три метода возвращают только собственные перечисляемые свойства, не унаследованные.

---

## Что такое Intl.NumberFormat и как его использовать?

- id: sudheerj-js-496
- tags: javascript, what-is-the-intl-numberformat-api-and-ho
- level: junior

API `Intl.NumberFormat` обеспечивает языково-зависимое форматирование чисел по правилам локали.

     ```javascript
     // Basic usage
     const formatter = new Intl.NumberFormat('en-US');
     console.log(formatter.format(1234567.89)); // "1,234,567.89"

     // Different locales
     console.log(new Intl.NumberFormat('de-DE').format(1234567.89));
     // "1.234.567,89"

     console.log(new Intl.NumberFormat('hi-IN').format(1234567.89));
     // "12,34,567.89"
     ```

 **Форматирование валюты:**
     ```javascript
     const usdFormatter = new Intl.NumberFormat('en-US', {
       style: 'currency',
       currency: 'USD'
     });
     console.log(usdFormatter.format(1234.56)); // "$1,234.56"

     const euroFormatter = new Intl.NumberFormat('de-DE', {
       style: 'currency',
       currency: 'EUR'
     });
     console.log(euroFormatter.format(1234.56)); // "1.234,56 €"
     ```

 **Форматирование процентов:**
     ```javascript
     const percentFormatter = new Intl.NumberFormat('en-US', {
       style: 'percent',
       minimumFractionDigits: 2
     });
     console.log(percentFormatter.format(0.1234)); // "12.34%"
     ```

 **Форматирование единиц измерения:**
     ```javascript
     const distanceFormatter = new Intl.NumberFormat('en-US', {
       style: 'unit',
       unit: 'kilometer',
       unitDisplay: 'long'
     });
     console.log(distanceFormatter.format(50)); // "50 kilometers"
     ```

 **Расширенные опции:**
     ```javascript
     const formatter = new Intl.NumberFormat('en-US', {
       minimumFractionDigits: 2,
       maximumFractionDigits: 2,
       useGrouping: true
     });
     console.log(formatter.format(1234.5)); // "1,234.50"
     ```

---

## Как реализовать цепочку вызовов методов в JavaScript?

- id: sudheerj-js-497
- tags: javascript, how-do-you-implement-method-chaining-in-
- level: senior

Цепочка методов — паттерн, при котором несколько методов вызываются на одном объекте последовательно, потому что каждый возвращает `this`.

     ```javascript
     class Calculator {
       constructor(value = 0) {
         this.value = value;
       }

       add(num) {
         this.value += num;
         return this; // Enable chaining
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

 **Продвинутый паттерн с обработкой ошибок:**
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

       from(table) {
         this.query += ` FROM ${table}`;
         return this;
       }

       where(condition, ...params) {
         this.query += ` WHERE ${condition}`;
         this.params.push(...params);
         return this;
       }

       build() {
         return { query: this.query, params: this.params };
       }
     }

     const query = new QueryBuilder()
       .select('id', 'name', 'email')
       .from('users')
       .where('age > ?', 18)
       .build();
     ```

 **Паттерн неизменяемой цепочки:**
     ```javascript
     class ImmutableArray {
       constructor(arr = []) {
         this.arr = arr;
       }

       map(fn) {
         return new ImmutableArray(this.arr.map(fn));
       }

       filter(fn) {
         return new ImmutableArray(this.arr.filter(fn));
       }

       value() {
         return this.arr;
       }
     }

     const result = new ImmutableArray([1, 2, 3, 4])
       .map(x => x * 2)
       .filter(x => x > 4)
       .value(); // [6, 8]
     ```

---

## В чём разница между Map и Object для хранения пар ключ-значение?

- id: sudheerj-js-498
- tags: javascript, what-are-the-differences-between-map-and
- level: junior

И Map, и Object хранят пары ключ-значение, но есть существенные различия:

 **Типы ключей:**
     ```javascript
     // Object - keys are always strings or symbols
     const obj = {};
     obj[1] = 'one';
     console.log(Object.keys(obj)); // ['1'] - converted to string

     // Map - keys can be any type
     const map = new Map();
     map.set(1, 'one');
     map.set({}, 'object');
     map.set(() => {}, 'function');
     ```

 **Свойство size:**
     ```javascript
     const map = new Map([['a', 1], ['b', 2]]);
     console.log(map.size); // 2

     const obj = { a: 1, b: 2 };
     console.log(Object.keys(obj).length); // Manual counting
     ```

 **Итерация:**
     ```javascript
     const map = new Map([['a', 1], ['b', 2]]);

     // Map is directly iterable
     for (const [key, value] of map) {
       console.log(key, value);
     }

     // Object requires Object.entries()
     for (const [key, value] of Object.entries(obj)) {
       console.log(key, value);
     }
     ```

 **Сравнительная таблица:**

 | Свойство | Map | Object |
 |---------|-----|--------|
 | Типы ключей | Любые | Только String/Symbol |
 | Размер | `map.size` | `Object.keys(obj).length` |
 | Итерация | Прямая | Нужно преобразование |
 | Порядок | Порядок вставки гарантирован | Не гарантирован (до ES2015) |
 | Производительность | Лучше при частых добавлениях/удалениях | Лучше для простых lookup |
 | Прототип | Нет риска prototype pollution | Есть цепочка прототипов |
 | JSON | Нет прямой поддержки | Нативная поддержка |

 **Когда использовать Map:**
     ```javascript
     // Frequent additions and deletions
     const cache = new Map();
     cache.set(key1, value1);
     cache.delete(key1);

     // Non-string keys
     const weakMap = new Map();
     const domElement = document.getElementById('btn');
     weakMap.set(domElement, { clicks: 0 });
     ```

 **Когда использовать Object:**
     ```javascript
     // Simple data structures
     const config = {
       apiUrl: 'https://api.example.com',
       timeout: 5000
     };

     // JSON serialization needed
     const data = { name: 'John', age: 30 };
     JSON.stringify(data);
     ```

---

## Для чего нужен Symbol.iterator и как его использовать?

- id: sudheerj-js-499
- tags: javascript, what-is-the-purpose-of-symbol-iterator-a
- level: senior

`Symbol.iterator` — well-known symbol, задающий итератор по умолчанию для объекта, делая его итерируемым в `for...of` и spread.

     ```javascript
     // Built-in iterables use Symbol.iterator
     const arr = [1, 2, 3];
     const iterator = arr[Symbol.iterator]();

     console.log(iterator.next()); // { value: 1, done: false }
     console.log(iterator.next()); // { value: 2, done: false }
     console.log(iterator.next()); // { value: 3, done: false }
     console.log(iterator.next()); // { value: undefined, done: true }
     ```

 **Создание пользовательских итерируемых объектов:**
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

     const range = new Range(1, 5);
     for (const num of range) {
       console.log(num); // 1, 2, 3, 4, 5
     }

     console.log([...range]); // [1, 2, 3, 4, 5]
     ```

 **С использованием генераторной функции:**
     ```javascript
     class Countdown {
       constructor(start) {
         this.start = start;
       }

       *[Symbol.iterator]() {
         for (let i = this.start; i >= 0; i--) {
           yield i;
         }
       }
     }

     const countdown = new Countdown(5);
     console.log([...countdown]); // [5, 4, 3, 2, 1, 0]
     ```

 **Практический пример — бесконечная последовательность:**
     ```javascript
     const fibonacci = {
       [Symbol.iterator]() {
         let prev = 0, curr = 1;
         return {
           next() {
             [prev, curr] = [curr, prev + curr];
             return { value: prev, done: false };
           }
         };
       }
     };

     // Get first 10 fibonacci numbers
     const fib10 = [];
     for (const num of fibonacci) {
       fib10.push(num);
       if (fib10.length === 10) break;
     }
     console.log(fib10); // [1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
     ```

---

## Как работает Intersection Observer API?

- id: sudheerj-js-500
- tags: javascript, how-does-the-intersection-observer-api-w
- level: senior

Intersection Observer API позволяет асинхронно наблюдать изменения пересечения целевого элемента с предком или viewport.

 **Базовое использование:**
     ```javascript
     const observer = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           console.log('Element is visible');
           entry.target.classList.add('visible');
         } else {
           console.log('Element is not visible');
         }
       });
     });

     const target = document.querySelector('.observe-me');
     observer.observe(target);
     ```

 **Ленивая загрузка изображений:**
     ```javascript
     const imageObserver = new IntersectionObserver((entries, observer) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           const img = entry.target;
           img.src = img.dataset.src;
           img.classList.add('loaded');
           observer.unobserve(img); // Stop observing after loading
         }
       });
     });

     document.querySelectorAll('img[data-src]').forEach(img => {
       imageObserver.observe(img);
     });
     ```

 **Бесконечная прокрутка:**
     ```javascript
     const infiniteScroll = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           loadMoreContent();
         }
       });
     }, {
       rootMargin: '100px' // Trigger 100px before reaching the element
     });

     const sentinel = document.querySelector('.load-more-trigger');
     infiniteScroll.observe(sentinel);
     ```

 **Опции:**
     ```javascript
     const options = {
       root: null, // viewport (default)
       rootMargin: '0px 0px -100px 0px', // Shrink observation area
       threshold: [0, 0.25, 0.5, 0.75, 1] // Trigger at multiple visibility levels
     };

     const observer = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         console.log(`Visibility: ${entry.intersectionRatio * 100}%`);
       });
     }, options);
     ```

 **Отслеживание времени видимости:**
     ```javascript
     let visibilityStartTime;

     const visibilityObserver = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           visibilityStartTime = Date.now();
         } else if (visibilityStartTime) {
           const visibilityDuration = Date.now() - visibilityStartTime;
           console.log(`Element was visible for ${visibilityDuration}ms`);
           visibilityStartTime = null;
         }
       });
     });
     ```

---
