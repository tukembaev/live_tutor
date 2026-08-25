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

Источник: https://github.com/sudheerj/javascript-interview-questions (500 вопросов)
-->

# JavaScript

## What are the possible ways to create objects in JavaScript

- id: sudheerj-js-001
- tags: javascript, what-are-the-possible-ways-to-create-obj
- level: junior

There are many ways to create objects in javascript as mentioned below:

 1. **Object literal syntax:**

 The object literal syntax (or object initializer), is a comma-separated set of name-value pairs wrapped in curly braces.

       ```javascript
       var object = {
         name: "Sudheer",
         age: 34,
       };
       ```

 Object literal property values can be of any data type, including array, function, and nested object.

 **Note:** This is one of the easiest ways to create an object and it's most commonly used for creating simple, ad-hoc objects.

 2. **Object constructor:**

 The simplest way to create an empty object is using the `Object` constructor. Currently this approach is not recommended.

       ```javascript
       var object = new Object();
       ```

 The `Object()` is a built-in constructor function so "new" keyword is not required for creating plain objects. The above code snippet can be re-written as:

       ```javascript
       var object = Object();
       ```
 However, `Object()` can be used to either create a plain object or convert a given value into its corresponding object wrapper, whereas `new Object()` is specifically used to explicitly create a new object instance.
 
 3. **Object's create method:**

 The `create` method of Object is used to create a new object by passing the specified prototype object and properties as arguments, i.e., this pattern is helpful to create new objects based on existing objects. In other words, this is useful for setting up **prototypal inheritance**. The second argument is optional and it is used to create properties on a newly created object.

 The following code creates a new empty object whose prototype is null.

       ```javascript
       var object = Object.create(null);
       ```

 The following example creates an object along with additional new properties.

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

 In this approach, create any function and apply the new operator to create object instances. This was the main way to do constructor-based OOP before ES6 classes.

       ```javascript
       function Person(name) {
         this.name = name;
         this.age = 21;
       }
       var object = new Person("Sudheer");
       ```
 5. **Function constructor with prototype:**

 This is similar to function constructor but it uses prototype for their properties and methods. Using prototype means you're sharing methods/properties across instances, which saves memory and improve performance.

       ```javascript
       function Person() {}
       Person.prototype.name = "Sudheer";
       var object = new Person();
       ```

 This is equivalent to creating an instance with `Object.create` method with a function prototype and then calling that function with an instance and parameters as arguments.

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

 The `Object.assign` method is used to copy all the properties from one or more source objects and stores them into a target object. This is mainly used for cloning and merging

 The following code creates a new staff object by copying properties of his working company and the car he owns.

       ```javascript
       const orgObject = { company: "XYZ Corp" };
       const carObject = { name: "Toyota" };
       const staff = Object.assign({}, orgObject, carObject);
       ```

 7. **ES6 Class syntax:**

 ES6 introduces class feature to create objects. This is syntactic sugar over the prototype-based system.

       ```javascript
       class Person {
         constructor(name) {
           this.name = name;
         }
       }

       var object = new Person("Sudheer");
       ```

 8. **Singleton pattern:**

 A Singleton is an object which can only be instantiated one time. Repeated calls to its constructor return the same instance. This way one can ensure that they don't accidentally create multiple instances.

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
 In modern JavaScript applications, singletons are commonly implemented using ES6 modules for their built-in caching behavior, or closures for encapsulated state management.

---

## What is a prototype chain

- id: sudheerj-js-002
- tags: javascript, what-is-a-prototype-chain
- level: junior

The prototype chain is a core concept in JavaScript’s inheritance model. It allows objects to inherit properties and methods from other objects. When you try to access a property or method on an object, JavaScript first looks for it on that object itself. If it’s not found, the engine looks up the object's internal `[[Prototype]]` reference (accessible via `Object.getPrototypeOf(obj)` or the deprecated `__proto__` property) and continues searching up the chain until it finds the property or reaches the end (usually `null`).

 For objects created via constructor functions, the prototype chain starts with the instance, then refers to the constructor’s `.prototype` object, and continues from there. For example:

    ```javascript
    function Person() {}
    const person1 = new Person();

    console.log(Object.getPrototypeOf(person1) === Person.prototype); // true
    ```

 This mechanism allows for property and method sharing among objects, enabling code reuse and a form of inheritance.

 **Summary:**

 * The prototype chain enables inheritance in JavaScript.
 * If a property isn’t found on an object, JavaScript looks up its prototype chain.
 * The prototype of an object instance can be accessed with `Object.getPrototypeOf(obj)` or `__proto__`.
 * The prototype of a constructor function is available via `Constructor.prototype`.
 * The chain ends when the prototype is `null`.

 The prototype chain among objects appears as below, 
 
 ![Screenshot](images/prototype_chain.png)

---

## What is the Difference Between `call`, `apply`, and `bind`

- id: sudheerj-js-003
- tags: javascript, what-is-the-difference-between-call-appl
- level: junior

In JavaScript, `call`, `apply`, and `bind` are methods that allow you to control the context (`this` value) in which a function is executed. While their purposes are similar, they differ in how they handle arguments and when the function is invoked.

 ---

 #### `call`

 - **Description:** 
 The `call()` method invokes a function immediately, allowing you to specify the value of `this` and pass arguments individually (comma-separated).

 - **Syntax:** 
    ```js
    func.call(thisArg, arg1, arg2, ...)
    ```

 - **Example:**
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

 - **Description:** 
 The `apply()` method is similar to `call()`, but it takes the function arguments as an array (or array-like object) instead of individual arguments.

 - **Syntax:** 
    ```js
    func.apply(thisArg, [argsArray])
    ```

 - **Example:**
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

 - **Description:** 
 The `bind()` method creates a new function with a specific `this` value and, optionally, preset initial arguments. Unlike `call` and `apply`, `bind` does **not** immediately invoke the function; instead, it returns a new function that you can call later.

 - **Syntax:** 
    ```js
    var boundFunc = func.bind(thisArg[, arg1[, arg2[, ...]]])
    ```

 - **Example:**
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

 #### Summary

 | Method | Invokes Function Immediately? | How Arguments Are Passed | Returns |
 |--------|-------------------------------|----------------------------------|--------------|
 | `call` | Yes | Comma-separated list | Function's result |
 | `apply`| Yes | Array or array-like object | Function's result |
 | `bind` | No | (Optional) preset, then rest | New function |

 ---

 ## Key Points

 - **`call`** and **`apply`** are almost interchangeable; both invoke the function immediately, but differ in how arguments are passed.
 - _Tip:_ "Call is for Comma-separated, Apply is for Array."
 - **`bind`** does not execute the function immediately. Instead, it creates a new function with the specified `this` value and optional arguments, which can be called later.

 - Use `call` or `apply` when you want to immediately invoke a function with a specific `this` context. Use `bind` when you want to create a new function with a specific `this` context to be invoked later.
 
 ---

---
