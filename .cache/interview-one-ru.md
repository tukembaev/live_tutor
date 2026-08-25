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

 1. **Object literal syntax:**

 Синтаксис литерала объекта (или инициализатор объекта) представляет собой набор пар «имя‑значение», разделённых запятыми и заключённых в фигурные скобки.

       ```javascript
       var object = {
         name: "Sudheer",
         age: 34,
       };
       ```

 Значения свойств литерала объекта могут быть любого типа данных, включая массив, функцию и вложенный объект.

 **Note:** Это один из самых простых способов создания объекта, и он наиболее часто используется для создания простых, одноразовых объектов.

 2. **Object constructor:**

 Самый простой способ создать пустой объект — использовать конструктор `Object`. В настоящее время такой подход не рекомендуется.

       ```javascript
       var object = new Object();
       ```

 `Object()` — встроенная функция‑конструктор, поэтому ключевое слово "new" не требуется для создания обычных объектов. Приведённый выше фрагмент кода можно переписать так:

       ```javascript
       var object = Object();
       ```
 Однако `Object()` может использоваться как для создания обычного объекта, так и для преобразования заданного значения в соответствующий объект‑обёртку, тогда как `new Object()` специально предназначен для явного создания нового экземпляра объекта.
 
 3. **Object's create method:**

 Метод `create` объекта Object используется для создания нового объекта путём передачи в него прототипа и свойств в качестве аргументов, т.е. этот приём полезен для создания новых объектов на основе существующих. Другими словами, он удобен для настройки **прототипного наследования**. Второй аргумент необязателен и используется для создания свойств в только что созданном объекте.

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

 4. **Function constructor:**

 В этом подходе создаётся любая функция, к которой применяется оператор new для создания экземпляров объектов. Раньше это был основной способ реализации ООП на основе конструкторов до появления классов ES6.

       ```javascript
       function Person(name) {
         this.name = name;
         this.age = 21;
       }
       var object = new Person("Sudheer");
       ```
 5. **Function constructor with prototype:**

 Это аналогично конструктору функции, но свойства и методы размещаются в prototype. Использование prototype означает, что методы/свойства разделяются между экземплярами, что экономит память и повышает производительность.

       ```javascript
       function Person() {}
       Person.prototype.name = "Sudheer";
       var object = new Person();
       ```

 Это эквивалентно созданию экземпляра с помощью метода `Object.create` и прототипа функции, а затем вызову этой функции с экземпляром и параметрами в качестве аргументов.

       ```javascript
       function func(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
       }

       var instance = new func(1, 2, 3);
       ```

 **(OR)**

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

 6. **Object's assign method:**

 Метод `Object.assign` используется для копирования всех свойств из одного или нескольких исходных объектов в целевой объект. Обычно его применяют для клонирования и объединения.


 Следующий код создает новый объект staff, копируя свойства его компании, в которой он работает, и автомобиля, которым он владеет.

       ```javascript
       const orgObject = { company: "XYZ Corp" };
       const carObject = { name: "Toyota" };
       const staff = Object.assign({}, orgObject, carObject);
       ```

 7. **ES6 Class syntax:**

 ES6 вводит возможность class для создания объектов. Это синтаксический сахар над прототипной системой.

       ```javascript
       class Person {
         constructor(name) {
           this.name = name;
         }
       }

       var object = new Person("Sudheer");
       ```

 8. **Singleton pattern:**

 Singleton — это объект, который может быть создан только один раз. Повторные вызовы его конструктора возвращают тот же экземпляр. Таким образом можно гарантировать, что случайно не будет создано несколько экземпляров.

 ##### Singleton with Closure (Classic JS Pattern)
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
 В современных JavaScript‑приложениях синглтоны обычно реализуются с помощью ES6‑модулей, благодаря их встроенному кэшированию, или с помощью замыканий для инкапсулированного управления состоянием.

---

## Что такое цепочка прототипов





---
