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

## What is JSON and its common operations

- id: sudheerj-js-004
- tags: javascript, what-is-json-and-its-common-operations
- level: junior

**JSON (JavaScript Object Notation)** is a lightweight, text-based data format that uses JavaScript object syntax for structuring data. It was popularized by Douglas Crockford and is widely used for transmitting data between a server and a client in web applications. JSON files typically have a `.json` extension and use the MIME type `application/json`. 

 #### Common Operations with JSON

 1. **Parsing**: Transforming a JSON-formatted string into a native JavaScript object.
      ```js
      const obj = JSON.parse(jsonString);
      ```
 - Example: 
        ```js
        const jsonString = '{"name":"John","age":30}';
        const obj = JSON.parse(jsonString);  // { name: "John", age: 30 }
        ```

 2. **Stringification**: Converting a JavaScript object into a JSON-formatted string, commonly used for data transmission or storage.
      ```js
      const jsonString = JSON.stringify(object);
      ```
 - Example: 
        ```js
        const obj = { name: "Jane", age: 25 };
        const jsonString = JSON.stringify(obj);  // '{"name":"Jane","age":25}'
        ```

---

## What is the purpose of the array slice method

- id: sudheerj-js-005
- tags: javascript, what-is-the-purpose-of-the-array-slice-m
- level: junior

The `slice()` method in JavaScript is used to extract a section of an array, returning a new array containing the selected elements. It does not modify the original array. The method takes two arguments:

 - **start**: The index at which extraction begins (inclusive).
 - **end** (optional): The index before which to end extraction (exclusive). If omitted, extraction continues to the end of the array.

 You can also use negative indices, which count from the end of the array.

 #### Examples:

    ```js
    let arrayIntegers = [1, 2, 3, 4, 5];

    let arrayIntegers1 = arrayIntegers.slice(0, 2);    // [1, 2]
    let arrayIntegers2 = arrayIntegers.slice(2, 3);    // [3]
    let arrayIntegers3 = arrayIntegers.slice(4);       // [5]
    let arrayIntegers4 = arrayIntegers.slice(-3, -1);  // [3, 4]
    ```

 **Note:** 
 The `slice()` method does **not** mutate (change) the original array; instead, it returns a new array containing the extracted elements.

---

## What is the purpose of the array splice method

- id: sudheerj-js-006
- tags: javascript, what-is-the-purpose-of-the-array-splice-
- level: junior

The `splice()` method in JavaScript is used to add, remove, or replace elements within an array. Unlike `slice()`, which creates a shallow copy and does not alter the original array, `splice()` **modifies the original array in place** and returns an array containing the removed elements.

 #### Syntax

    ```javascript
    array.splice(start, deleteCount, item1, item2, ...)
    ```
 - **start:** The index at which to start changing the array.
 - **deleteCount:** (Optional) The number of elements to remove from the array. If omitted, all elements from the start index to the end of the array will be removed.
 - **item1, item2, ...:** (Optional) Elements to add to the array, starting at the start position.

 #### Examples

    ```javascript
    let arrayIntegersOriginal1 = [1, 2, 3, 4, 5];
    let arrayIntegersOriginal2 = [1, 2, 3, 4, 5];
    let arrayIntegersOriginal3 = [1, 2, 3, 4, 5];

    // Remove the first two elements
    let arrayIntegers1 = arrayIntegersOriginal1.splice(0, 2); 
    // arrayIntegers1: [1, 2]
    // arrayIntegersOriginal1 (after): [3, 4, 5]

    // Remove all elements from index 3 onwards
    let arrayIntegers2 = arrayIntegersOriginal2.splice(3);     
    // arrayIntegers2: [4, 5]
    // arrayIntegersOriginal2 (after): [1, 2, 3]

    // Remove 1 element at index 3, then insert "a", "b", "c" at that position
    let arrayIntegers3 = arrayIntegersOriginal3.splice(3, 1, "a", "b", "c"); 
    // arrayIntegers3: [4]
    // arrayIntegersOriginal3 (after): [1, 2, 3, "a", "b", "c", 5]
    ```

 **Note:** 
 - The `splice()` method **modifies the original array**.
 - It returns an array containing the elements that were removed (if any).
 - You can use it both to remove and insert elements in a single operation.

---

## What is the difference between slice and splice

- id: sudheerj-js-007
- tags: javascript, what-is-the-difference-between-slice-and
- level: junior

Here are the key differences between `slice()` and `splice()` methods in JavaScript arrays:

 | `slice()` | `splice()` |
 | ------------------------------------------------- | --------------------------------------------------- |
 | Does **not** modify the original array (immutable) | Modifies the original array (mutable) |
 | Returns a **shallow copy** (subset) of selected elements | Returns an array of the **removed** elements |
 | Used to **extract** elements from an array | Used to **add**, **remove**, or **replace** elements in an array |
 | Syntax: `array.slice(start, end)` | Syntax: `array.splice(start, deleteCount, ...items)` |

 **Summary:** 
 - Use `slice()` when you want to copy or extract elements without altering the original array.
 - Use `splice()` when you need to add, remove, or replace elements and want to change the original array.

---

## How do you compare Object and Map

- id: sudheerj-js-008
- tags: javascript, how-do-you-compare-object-and-map
- level: junior

**Objects** and **Maps** both allow you to associate keys with values, retrieve those values, delete keys, and check if a key exists. Historically, Objects have been used as Maps, but there are several key differences that make `Map` a better choice in certain scenarios:

 | Feature | Object | Map |
 |--------------------------|-----------------------------------------------------|----------------------------------------------------------|
 | **Key Types** | Only strings and symbols are valid keys | Any value can be used as a key (objects, functions, primitives) |
 | **Key Order** | Keys are unordered (in practice, insertion order is mostly preserved for string keys, but not guaranteed) | Keys are ordered by insertion; iteration follows insertion order |
 | **Size Property** | No built-in way to get the number of keys; must use `Object.keys(obj).length` | Use the `.size` property for the number of entries |
 | **Iterability** | Not directly iterable; must use `Object.keys`, `Object.values`, or `Object.entries` | Directly iterable with `for...of`, `.keys()`, `.values()`, `.entries()` |
 | **Prototype** | Has a prototype chain; may have default properties that can collide with custom keys (can be avoided with `Object.create(null)`) | Does not have a prototype, so there are no default keys |
 | **Performance** | May be less efficient for frequent additions/removals | Optimized for frequent additions and deletions |
 | **Serialization** | Can be easily serialized to JSON | Cannot be directly serialized to JSON |

---

## What is the difference between == and === operators

- id: sudheerj-js-009
- tags: javascript, what-is-the-difference-between-and-opera
- level: junior

JavaScript provides two types of equality operators:

 - **Loose equality (`==`, `!=`)**: Performs type conversion if the types differ, comparing values after converting them to a common type.
 - **Strict equality (`===`, `!==`)**: Compares both value and type, without any type conversion.

 #### Strict Equality (`===`)
 - Two strings are strictly equal if they have exactly the same sequence of characters and length.
 - Two numbers are strictly equal if they have the same numeric value.
 - **Special cases:**
 - `NaN === NaN` is `false`
 - `+0 === -0` is `true`
 - Two booleans are strictly equal if both are `true` or both are `false`.
 - Two objects are strictly equal if they refer to the **same object** in memory.
 - `null` and `undefined` are **not** strictly equal.

 #### Loose Equality (`==`)
 - Converts operands to the same type before making the comparison.
 - `null == undefined` is `true`.
 - `"1" == 1` is `true` because the string is converted to a number.
 - `0 == false` is `true` because `false` is converted to `0`.

 #### Examples:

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

## What are lambda expressions or arrow functions

- id: sudheerj-js-010
- tags: javascript, what-are-lambda-expressions-or-arrow-fun
- level: junior

**Arrow functions** (also known as "lambda expressions") provide a concise syntax for writing function expressions in JavaScript. Introduced in ES6, arrow functions are often shorter and more readable, especially for simple operations or callbacks.

 #### Key Features:
 - Arrow functions do **not** have their own `this`, `arguments`, `super`, or `new.target` bindings. They inherit these from their surrounding (lexical) context.
 - They are best suited for non-method functions, such as callbacks or simple computations.
 - Arrow functions **cannot** be used as constructors and do not have a `prototype` property.
 - They also cannot be used with `new`, `yield`, or as generator functions.

 #### Syntax Examples:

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

## What is a first class function

- id: sudheerj-js-011
- tags: javascript, what-is-a-first-class-function
- level: junior

In JavaScript, **first-class functions(first-class citizens)** mean that functions are treated like any other variable. That means:

 1. You can assign a function to a variable.
 2. You can pass a function as an argument to another function.
 3. You can return a function from another function.

 This capability enables powerful patterns like callbacks, higher-order functions, event handling, and functional programming in JavaScript.
 
 For example, the handler function below is assigned to a variable and then passed as an argument to the `addEventListener` method.

    ```javascript
    const handler = () => console.log("This is a click handler function");
    document.addEventListener("click", handler);
    ```

---

## What is a first order function

- id: sudheerj-js-012
- tags: javascript, what-is-a-first-order-function
- level: junior

A first-order function is a function that doesn’t accept another function as an argument and doesn’t return a function as its return value. i.e, It's a regular function that works with primitive or non-function values.

    ```javascript
    const firstOrder = () => console.log("I am a first order function!");
    ```

---

## What is a higher order function

- id: sudheerj-js-013
- tags: javascript, what-is-a-higher-order-function
- level: junior

A higher-order function is a function that either accepts another function as an argument, returns a function as its result, or both. This concept is a core part of JavaScript's functional programming capabilities and is widely used for creating modular, reusable, and expressive code.

 The syntactic structure of higher order function will be explained with an example as follows,

      ```javascript
      // First-order function (does not accept or return another function)
      const firstOrderFunc = () => 
        console.log("Hello, I am a first-order function");

      // Higher-order function (accepts a function as an argument)
      const higherOrder = (callback) => callback();

      // Passing the first-order function to the higher-order function
      higherOrder(firstOrderFunc);
      ```

 In this example:

 1. `firstOrderFunc` is a regular (first-order) function.

 2. `higherOrder` is a higher-order function because it takes another function as an argument.

 3. `firstOrderFunc` is also called a **callback function** because it is passed to and executed by another function.

---

## What is a unary function

- id: sudheerj-js-014
- tags: javascript, what-is-a-unary-function
- level: junior

A unary function (also known as a **monadic** function) is a function that **accepts exactly one argument**. The term "unary" simply refers to the function's arity—the number of arguments it takes.

 Let us take an example of unary function,

    ```javascript
    const unaryFunction = (a) => console.log(a + 10); // This will add 10 to the input and log the result
    unaryFunction(5); // Output: 15
    ```
 In this example:

 - `unaryFunction` takes a single parameter `a`, making it a unary function.
 - It performs a simple operation: adding 10 to the input and printing the result.

---

## What is the currying function

- id: sudheerj-js-015
- tags: javascript, what-is-the-currying-function
- level: senior

**Currying** is the process of transforming a function with **multiple arguments** into a sequence of **nested functions**, each accepting **only one argument** at a time.

 This concept is named after mathematician **Haskell Curry**, and is commonly used in functional programming to enhance modularity and reuse.

 ## Before Currying (Normal n-ary Function)

    ```javascript
    const multiArgFunction = (a, b, c) => a + b + c;

    console.log(multiArgFunction(1, 2, 3)); // Output: 6
    ```
 This is a standard function that takes three arguments at once.

 ## After Currying (Unary Function Chain)
    ```javascript
    const curryUnaryFunction = (a) => (b) => (c) => a + b + c;

    console.log(curryUnaryFunction(1));       // Returns: function (b) => ...
    console.log(curryUnaryFunction(1)(2));    // Returns: function (c) => ...
    console.log(curryUnaryFunction(1)(2)(3)); // Output: 6

    ```
 Each function in the chain accepts one argument and returns the next function, until all arguments are provided and the final result is computed.

 ## Benefits of Currying
 - Improves code reusability
 → You can partially apply functions with known arguments.

 - Enhances functional composition
 → Easier to compose small, pure functions.

 - Encourages clean, modular code
 → You can split logic into smaller single-responsibility functions.

---

## What is a pure function

- id: sudheerj-js-016
- tags: javascript, what-is-a-pure-function
- level: junior

A **pure function** is a function whose output depends only on its input arguments and produces no side effects. This means that given the same inputs, a pure function will always return the same output, and it does not modify any external state or data.

 Let's take an example to see the difference between pure and impure functions,

 #### Example: Pure vs. Impure Functions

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
 - `impureAddNumber` changes the external variable numberArray and returns the new length of the array, making it impure.
 - `pureAddNumber` creates a new array with the added number and does not modify the original array, making it pure.

---

## What are the benefits of pure functions

- id: sudheerj-js-017
- tags: javascript, what-are-the-benefits-of-pure-functions
- level: junior

Some of the major benefits of pure functions are listed below,

 - **Easier testing:** Since output depends only on input, pure functions are simple to test.
 - **Predictability:** No hidden side effects make behavior easier to reason about.
 - **Immutability:** Pure functions align with ES6 best practices, such as preferring const over let, supporting safer and more maintainable code.
 - **No side effects:** Reduces bugs related to shared state or mutation.

---

## What is the purpose of the let keyword

- id: sudheerj-js-018
- tags: javascript, what-is-the-purpose-of-the-let-keyword
- level: junior

The `let` keyword in JavaScript is used to declare a **block-scoped local variable**. This means that variables declared with `let` are only accessible within the block, statement, or expression where they are defined. This is a significant improvement over the older `var` keyword, which is function-scoped (or globally-scoped if declared outside a function), and does not respect block-level scoping.

 #### Key Features of `let`:
 - **Block Scope:** The variable exists only within the nearest enclosing block (e.g., inside an `{}` pair).
 - **No Hoisting Issues:** While `let` declarations are hoisted, they are not initialized until the code defining them is executed. Accessing them before declaration results in a ReferenceError (temporal dead zone).
 - **No Redeclaration:** The same variable cannot be declared twice in the same scope with `let`.

 #### Example:

    ```javascript
    let counter = 30;
    if (counter === 30) {
      let counter = 31;
      console.log(counter); // Output: 31 (block-scoped variable inside if-block)
    }
    console.log(counter); // Output: 30 (outer variable, unaffected by inner block)
    ```

 In this example, the `counter` inside the `if` block is a separate variable from the one outside. The `let` keyword ensures that both have their own distinct scope.

 In summary, you need to use `let` when you want variables to be limited to the block in which they are defined, preventing accidental overwrites and bugs related to variable scope.

---

## What is the difference between let and var

- id: sudheerj-js-019
- tags: javascript, what-is-the-difference-between-let-and-v
- level: junior

You can list out the differences in a tabular format

 | var | let |
 | -------------------------------------------------------------- | --------------------------------------------- |
 | It has been available from the beginning of JavaScript | Introduced as part of ES6 |
 | It has function scope | It has block scope |
 | Variable declaration will be hoisted, initialized as undefined | Hoisted but not initialized |
 | It is possible to re-declare the variable in the same scope | It is not possible to re-declare the variable |

 Let's take an example to see the difference,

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

## What is the reason to choose the name let as a keyword

- id: sudheerj-js-020
- tags: javascript, what-is-the-reason-to-choose-the-name-le
- level: junior

The keyword `let` was chosen because it originates from mathematical notation, where "let" is used to introduce new variables (for example, "let x = 5"). This term was adopted by several early programming languages such as Scheme and BASIC, establishing a tradition in computer science. JavaScript follows this convention by using `let` to declare variables with block scope, providing a modern alternative to `var`. The choice helps make the language more familiar to programmers coming from other languages and aligns with the mathematical practice of variable assignment.

---

## How do you redeclare variables in a switch block without an error

- id: sudheerj-js-021
- tags: javascript, how-do-you-redeclare-variables-in-a-swit
- level: junior

When you try to redeclare variables using `let` or `const` in multiple `case` clauses of a `switch` statement, you will get a SyntaxError. This happens because, in JavaScript, all `case` clauses within a `switch` statement share the same block scope. For example:
 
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
 
 To avoid this error, you can create a new block scope within each `case` clause by wrapping the code in curly braces `{}`. This way, each `let` or `const` declaration is scoped only to that block, and redeclaration errors are avoided:
 
    ```javascript
    let counter = 1;
    switch (x) {
      case 0: {
        let name;
        // code for case 0
        break;
      }
      case 1: {
        let name; // No SyntaxError
        // code for case 1
        break;
      }
    }
    ```
 
 That means, to safely redeclare variables in different cases of a switch statement, wrap each case’s code in its own block using curly braces. This ensures each variable declaration is scoped to its specific case block.

---

## What is the Temporal Dead Zone

- id: sudheerj-js-022
- tags: javascript, what-is-the-temporal-dead-zone
- level: junior

The **Temporal Dead Zone (TDZ)** refers to the period between the start of a block and the point where a variable declared with `let` or `const` is initialized. During this time, the variable exists in scope but **cannot be accessed**, and attempting to do so results in a `ReferenceError`.
 
 This behavior is part of **JavaScript's ES6 (ECMAScript 2015)** specification and applies **only to variables declared with `let` and `const`**, not `var`. Variables declared with `var` are **hoisted** and initialized with `undefined`, so accessing them before the declaration does not throw an error, though it can lead to unexpected results.
 
 #### Example
 
    ```javascript
    function someMethod() {
        console.log(counter1); // Output: undefined (due to var hoisting)
        console.log(counter2); // Throws ReferenceError (TDZ for let)
    
        var counter1 = 1;
        let counter2 = 2;
    }
    ```

---

## What is an IIFE (Immediately Invoked Function Expression)

- id: sudheerj-js-023
- tags: javascript, what-is-an-iife-immediately-invoked-func
- level: junior

IIFE (Immediately Invoked Function Expression) is a JavaScript function that runs as soon as it is defined. The signature of it would be as below,

    ```javascript
    (function () {
      // logic here
    })();
    ```

 The primary reason to use an IIFE is to obtain data privacy because any variables declared within the IIFE cannot be accessed by the outside world. i.e, If you try to access variables from the IIFE then it throws an error as below,

    ```javascript
    (function () {
      var message = "IIFE";
      console.log(message);
    })();
    console.log(message); //Error: message is not defined
    ```

---

## How do you decode or encode a URL in JavaScript?

- id: sudheerj-js-024
- tags: javascript, how-do-you-decode-or-encode-a-url-in-jav
- level: junior

`encodeURI()` function is used to encode an URL. This function requires a URL string as a parameter and return that encoded string.
 `decodeURI()` function is used to decode an URL. This function requires an encoded URL string as parameter and return that decoded string.

 **Note:** If you want to encode characters such as `/ ? : @ & = + $ #` then you need to use `encodeURIComponent()`.

    ```javascript
    let uri = "employeeDetails?name=john&occupation=manager";
    let encoded_uri = encodeURI(uri);
    let decoded_uri = decodeURI(encoded_uri);
    ```

---

## What is memoization

- id: sudheerj-js-025
- tags: javascript, what-is-memoization
- level: senior

Memoization is a functional programming technique which attempts to increase a function’s performance by caching its previously computed results. Each time a memoized function is called, its parameters are used to index the cache. If the data is present, then it can be returned, without executing the entire function. Otherwise the function is executed and then the result is added to the cache.
 Let's take an example of adding function with memoization,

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
    // returned function from memoizeAddition
    const addition = memoizeAddition();
    console.log(addition(20)); //output: 40 calculated
    console.log(addition(20)); //output: 40 cached
    ```

---

## What is Hoisting

- id: sudheerj-js-026
- tags: javascript, what-is-hoisting
- level: junior

Hoisting is JavaScript's default behavior where **variable and function declarations** are moved to the top of their scope before code execution. This means you can access certain variables and functions even before they are defined in the code.

Example of variable hoisting:

```
console.log(message); // Output: undefined
var message = "The variable has been hoisted";
```

```
var message;
console.log(message); // undefined
message = "The variable has been hoisted";
```

Example of function hoisting:

```
message("Good morning"); // Output: Good morning

function message(name) {
  console.log(name);
}
```

Because of hoisting, functions can be used before they are declared.

---

## What are classes in ES6

- id: sudheerj-js-027
- tags: javascript, what-are-classes-in-es6
- level: junior

In ES6, JavaScript classes are primarily syntactic sugar over JavaScript’s existing prototype-based inheritance.
 For example, the prototype based inheritance written in function expression as below,

    ```javascript
    function Bike(model, color) {
      this.model = model;
      this.color = color;
    }

    Bike.prototype.getDetails = function () {
      return this.model + " bike has" + this.color + " color";
    };
    ```

 Whereas ES6 classes can be defined as an alternative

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

## What are closures

- id: sudheerj-js-028
- tags: javascript, what-are-closures
- level: junior

A closure is the combination of a function bundled(enclosed) together with its lexical environment within which that function was declared. i.e, It is an inner function that has access to the outer or enclosing function’s variables, functions and other data even after the outer function has finished its execution. The closure has three scope chains.

 1. Own scope where variables defined between its curly brackets
 2. Outer function's variables
 3. Global variables

 Let's take an example of closure concept,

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

 As per the above code, the inner function(i.e, greetingInfo) has access to the variables in the outer function scope(i.e, Welcome) even after the outer function has returned.

---

## What are modules

- id: sudheerj-js-029
- tags: javascript, what-are-modules
- level: junior

Modules refer to small units of independent, reusable code and also act as the foundation of many JavaScript design patterns. Most of the JavaScript modules export an object literal, a function, or a constructor

---

## Why do you need modules

- id: sudheerj-js-030
- tags: javascript, why-do-you-need-modules
- level: junior

Below are the list of benefits using modules in javascript ecosystem

 1. Maintainability
 2. Reusability
 3. Namespacing

---

## What is scope in javascript

- id: sudheerj-js-031
- tags: javascript, what-is-scope-in-javascript
- level: junior

Scope is the accessibility of variables, functions, and objects in some particular part of your code during runtime. In other words, scope determines the visibility of variables and other resources in areas of your code.

---

## What is a service worker

- id: sudheerj-js-032
- tags: javascript, what-is-a-service-worker
- level: senior

A Service worker is basically a script (JavaScript file) that runs in the background, separate from a web page and provides features that don't need a web page or user interaction. Some of the major features of service workers are Rich offline experiences(offline first web application development), periodic background syncs, push notifications, intercept and handle network requests and programmatically managing a cache of responses.

---

## How do you manipulate DOM using a service worker

- id: sudheerj-js-033
- tags: javascript, how-do-you-manipulate-dom-using-a-servic
- level: senior

Service worker can't access the DOM directly. But it can communicate with the pages it controls by responding to messages sent via the `postMessage` interface, and those pages can manipulate the DOM.

---

## How do you reuse information across service worker restarts

- id: sudheerj-js-034
- tags: javascript, how-do-you-reuse-information-across-serv
- level: senior

The problem with service worker is that it gets terminated when not in use, and restarted when it's next needed, so you cannot rely on global state within a service worker's `onfetch` and `onmessage` handlers. In this case, service workers will have access to IndexedDB API in order to persist and reuse across restarts.

---

## What is IndexedDB

- id: sudheerj-js-035
- tags: javascript, what-is-indexeddb
- level: senior

IndexedDB is a low-level API for client-side storage of larger amounts of structured data, including files/blobs. This API uses indexes to enable high-performance searches of this data.

---

## What is web storage

- id: sudheerj-js-036
- tags: javascript, what-is-web-storage
- level: junior

Web storage is an API that provides a mechanism by which browsers can store key/value pairs locally within the user's browser, in a much more intuitive fashion than using cookies. The web storage provides two mechanisms for storing data on the client.

 1. **Local storage:** It stores data for current origin with no expiration date.
 2. **Session storage:** It stores data for one session and the data is lost when the browser tab is closed.

---

## What is a post message

- id: sudheerj-js-037
- tags: javascript, what-is-a-post-message
- level: junior

Post message is a method that enables cross-origin communication between Window objects.(i.e, between a page and a pop-up that it spawned, or between a page and an iframe embedded within it). Generally, scripts on different pages are allowed to access each other if and only if the pages follow same-origin policy(i.e, pages share the same protocol, port number, and host).

---

## What is a Cookie

- id: sudheerj-js-038
- tags: javascript, what-is-a-cookie
- level: junior

A cookie is a piece of data that is stored on your computer to be accessed by your browser. Cookies are saved as key/value pairs.
 For example, you can create a cookie named username as below,

    ```javascript
    document.cookie = "username=John";
    ```

 ![Screenshot](images/cookie.png)

---

## Why do you need a Cookie

- id: sudheerj-js-039
- tags: javascript, why-do-you-need-a-cookie
- level: junior

Cookies are used to remember information about the user profile(such as username). It basically involves two steps,

 1. When a user visits a web page, the user profile can be stored in a cookie.
 2. Next time the user visits the page, the cookie remembers the user profile.

---

## What are the options in a cookie

- id: sudheerj-js-040
- tags: javascript, what-are-the-options-in-a-cookie
- level: junior

There are few below options available for a cookie,

 1. By default, the cookie is deleted when the browser is closed but you can change this behavior by setting expiry date (in UTC time).

    ```javascript
    document.cookie = "username=John; expires=Sat, 8 Jun 2019 12:00:00 UTC";
    ```

 2. By default, the cookie belongs to a current page. But you can tell the browser what path the cookie belongs to using a path parameter.

    ```javascript
    document.cookie = "username=John; path=/services";
    ```

---

## How do you delete a cookie

- id: sudheerj-js-041
- tags: javascript, how-do-you-delete-a-cookie
- level: junior

You can delete a cookie by setting the expiry date as a passed date. You don't need to specify a cookie value in this case.
 For example, you can delete a username cookie in the current page as below.

    ```javascript
    document.cookie =
      "username=; expires=Fri, 07 Jun 2019 00:00:00 UTC; path=/;";
    ```

 **Note:** You should define the cookie path option to ensure that you delete the right cookie. Some browsers doesn't allow to delete a cookie unless you specify a path parameter.

---

## What are the differences between cookie, local storage and session storage

- id: sudheerj-js-042
- tags: javascript, what-are-the-differences-between-cookie-
- level: junior

Below are some of the differences between cookie, local storage and session storage,

 | Feature | Cookie | Local storage | Session storage |
 | --------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------- |
 | Accessed on client or server side | Both server-side & client-side. The `set-cookie` HTTP response header is used by server inorder to send it to user. | client-side only | client-side only |
 | Expiry | Manually configured using Expires option | Forever until deleted | until tab is closed |
 | SSL support | Supported | Not supported | Not supported |
 | Maximum data size | 4KB | 5 MB | 5MB |
 | Accessible from | Any window | Any window | Same tab |
 | Sent with requests | Yes | No | No |

---

## What is the main difference between localStorage and sessionStorage

- id: sudheerj-js-043
- tags: javascript, what-is-the-main-difference-between-loca
- level: junior

LocalStorage is the same as SessionStorage but it persists the data even when the browser is closed and reopened(i.e it has no expiration time) whereas in sessionStorage data gets cleared when the page session ends.

---

## How do you access web storage

- id: sudheerj-js-044
- tags: javascript, how-do-you-access-web-storage
- level: junior

The Window object implements the `WindowLocalStorage` and `WindowSessionStorage` objects which has `localStorage`(window.localStorage) and `sessionStorage`(window.sessionStorage) properties respectively. These properties create an instance of the Storage object, through which data items can be set, retrieved and removed for a specific domain and storage type (session or local).
 For example, you can read and write on local storage objects as below

    ```javascript
    localStorage.setItem("logo", document.getElementById("logo").value);
    localStorage.getItem("logo");
    ```

---

## What are the methods available on session storage

- id: sudheerj-js-045
- tags: javascript, what-are-the-methods-available-on-sessio
- level: junior

The session storage provided methods for reading, writing and clearing the session data

    ```javascript
    // Save data to sessionStorage
    sessionStorage.setItem("key", "value");

    // Get saved data from sessionStorage
    let data = sessionStorage.getItem("key");

    // Remove saved data from sessionStorage
    sessionStorage.removeItem("key");

    // Remove all saved data from sessionStorage
    sessionStorage.clear();
    ```

---

## What is a storage event and its event handler

- id: sudheerj-js-046
- tags: javascript, what-is-a-storage-event-and-its-event-ha
- level: junior

The StorageEvent is an event that fires when a storage area has been changed in the context of another document. Whereas onstorage property is an EventHandler for processing storage events.
 The syntax would be as below

    ```javascript
    window.onstorage = functionRef;
    ```

 Let's take the example usage of onstorage event handler which logs the storage key and it's values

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

## Why do you need web storage

- id: sudheerj-js-047
- tags: javascript, why-do-you-need-web-storage
- level: junior

Web storage is more secure, and large amounts of data can be stored locally, without affecting website performance. Also, the information is never transferred to the server. Hence this is a more recommended approach than Cookies.

---

## How do you check web storage browser support

- id: sudheerj-js-048
- tags: javascript, how-do-you-check-web-storage-browser-sup
- level: junior

You need to check browser support for localStorage and sessionStorage before using web storage,

    ```javascript
    if (typeof Storage !== "undefined") {
      // Code for localStorage/sessionStorage.
    } else {
      // Sorry! No Web Storage support..
    }
    ```

---

## How do you check web workers browser support

- id: sudheerj-js-049
- tags: javascript, how-do-you-check-web-workers-browser-sup
- level: senior

You need to check browser support for web workers before using it

    ```javascript
    if (typeof Worker !== "undefined") {
      // code for Web worker support.
    } else {
      // Sorry! No Web Worker support..
    }
    ```

---

## Give an example of a web worker

- id: sudheerj-js-050
- tags: javascript, give-an-example-of-a-web-worker
- level: senior

You need to follow below steps to start using web workers for counting example

 1. Create a Web Worker File: You need to write a script to increment the count value. Let's name it as counter.js

    ```javascript
    let i = 0;

    function timedCount() {
      i = i + 1;
      postMessage(i);
      setTimeout("timedCount()", 500);
    }

    timedCount();
    ```

 Here postMessage() method is used to post a message back to the HTML page

 2. Create a Web Worker Object: You can create a web worker object by checking for browser support. Let's name this file as web_worker_example.js

    ```javascript
    if (typeof w == "undefined") {
      w = new Worker("counter.js");
    }
    ```

 and we can receive messages from web worker

    ```javascript
    w.onmessage = function (event) {
      document.getElementById("message").innerHTML = event.data;
    };
    ```

 3. Terminate a Web Worker:
 Web workers will continue to listen for messages (even after the external script is finished) until it is terminated. You can use the terminate() method to terminate listening to the messages.

    ```javascript
    w.terminate();
    ```

 4. Reuse the Web Worker: If you set the worker variable to undefined you can reuse the code

    ```javascript
    w = undefined;
    ```

---

## What are the restrictions of web workers on DOM

- id: sudheerj-js-051
- tags: javascript, what-are-the-restrictions-of-web-workers
- level: senior

WebWorkers don't have access to below javascript objects since they are defined in an external files

 1. Window object
 2. Document object
 3. Parent object

---

## What is a promise

- id: sudheerj-js-052
- tags: javascript, what-is-a-promise
- level: junior

A **Promise** is a JavaScript object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value. It acts as a placeholder for a value that may not be available yet but will be resolved in the future.

 A Promise can be in one of **three states**:
 - `pending`: Initial state, neither fulfilled nor rejected.
 - `fulfilled`: The operation completed successfully.
 - `rejected`: The operation failed (e.g., due to a network error).

 #### Promise Syntax

    ```javascript
    const promise = new Promise(function (resolve, reject) {
      // Perform async operation
    });
    ```
 #### Example: Creating and Using a Promise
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
 In the above example:

 * A `Promise` is created to handle an asynchronous operation with `resolve` and `reject` callbacks.
 * The `setTimeout` resolves the promise with a value after 5 seconds.
 * `.then()`, `.catch()`, and `.finally()` are used to handle success, errors, and cleanup respectively.

 The action flow of a promise will be as below,

 ![Screenshot](images/promises.png)

---

## Why do you need a promise

- id: sudheerj-js-053
- tags: javascript, why-do-you-need-a-promise
- level: junior

Promises are **used to handle asynchronous operations**, especially in languages like JavaScript, which often work with non-blocking operations such as network requests, file I/O, and timers. When an operation is asynchronous, it doesn't immediately return a result; instead, it works in the background and provides the result later. Handling this in a clean, organized way can be difficult without a structured approach.

 Promises are used to:

 1. **Handle asynchronous operations**.
 2. **Provide a cleaner alternative to callbacks**.
 3. **Avoid callback hell**.
 4. **Make code more readable and maintainable**.

---

## Explain the three states of promise

- id: sudheerj-js-054
- tags: javascript, explain-the-three-states-of-promise
- level: junior

Promises have three states:

 1. **Pending:** This is an initial state of the Promise before an operation begins
 2. **Fulfilled:** This state indicates that the specified operation was completed.
 3. **Rejected:** This state indicates that the operation did not complete. In this case an error value will be thrown.

---

## What is a callback function

- id: sudheerj-js-055
- tags: javascript, what-is-a-callback-function
- level: junior

A callback function is a function passed into another function as an argument. This function is invoked inside the outer function to complete an action.
 Let's take a simple example of how to use callback function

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

## Why do we need callbacks

- id: sudheerj-js-056
- tags: javascript, why-do-we-need-callbacks
- level: junior

The callbacks are needed because javascript is an event driven language. That means instead of waiting for a response, javascript will keep executing while listening for other events.
 Let's take an example with the first function invoking an API call(simulated by setTimeout) and the next function which logs the message.

    ```javascript
    function firstFunction() {
      // Simulate a code delay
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

 As observed from the output, javascript didn't wait for the response of the first function and the remaining code block got executed. So callbacks are used in a way to make sure that certain code doesn’t execute until the other code finishes execution.

---

## What is a callback hell

- id: sudheerj-js-057
- tags: javascript, what-is-a-callback-hell
- level: junior

Callback Hell is an anti-pattern with multiple nested callbacks which makes code hard to read and debug when dealing with asynchronous logic. The callback hell looks like below,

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

## What are server-sent events

- id: sudheerj-js-058
- tags: javascript, what-are-server-sent-events
- level: junior

Server-sent events (SSE) is a server push technology enabling a browser to receive automatic updates from a server via HTTP connection without resorting to polling. These are a one way communications channel - events flow from server to client only. This has been used in Facebook/Twitter/X updates, stock price updates, news feeds etc.

---

## How do you receive server-sent event notifications

- id: sudheerj-js-059
- tags: javascript, how-do-you-receive-server-sent-event-not
- level: junior

The EventSource object is used to receive server-sent event notifications. For example, you can receive messages from server as below,

    ```javascript
    if (typeof EventSource !== "undefined") {
      var source = new EventSource("sse_generator.js");
      source.onmessage = function (event) {
        document.getElementById("output").innerHTML += event.data + "<br>";
      };
    }
    ```

---

## How do you check browser support for server-sent events

- id: sudheerj-js-060
- tags: javascript, how-do-you-check-browser-support-for-ser
- level: junior

You can perform browser support for server-sent events before using it as below,

    ```javascript
    if (typeof EventSource !== "undefined") {
      // Server-sent events supported. Let's have some code here!
    } else {
      // No server-sent events supported
    }
    ```

---

## What are the events available for server sent events

- id: sudheerj-js-061
- tags: javascript, what-are-the-events-available-for-server
- level: junior

Below are the list of events available for server sent events
 | Event | Description |
 |---- | ---------
 | onopen | It is used when a connection to the server is opened |
 | onmessage | This event is used when a message is received |
 | onerror | It happens when an error occurs|

---

## What are the main rules of promise

- id: sudheerj-js-062
- tags: javascript, what-are-the-main-rules-of-promise
- level: junior

A promise must follow a specific set of rules:

 1. A promise is an object that supplies a standard-compliant `.then()` method
 2. A pending promise may transition into either fulfilled or rejected state
 3. A fulfilled or rejected promise is settled and it must not transition into any other state.
 4. Once a promise is settled, the value must not change.

---

## What is callback in callback

- id: sudheerj-js-063
- tags: javascript, what-is-callback-in-callback
- level: junior

You can nest one callback inside in another callback to execute the actions sequentially one by one. This is known as callbacks in callbacks. Beware, too many levels of nesting lead to [Callback hell](https://github.com/sudheerj/javascript-interview-questions?tab=readme-ov-file#what-is-a-callback-hell)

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

## What is promise chaining

- id: sudheerj-js-064
- tags: javascript, what-is-promise-chaining
- level: junior

The process of executing a sequence of asynchronous tasks one after another using promises is known as Promise chaining. Let's take an example of promise chaining for calculating the final result,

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

 In the above handlers, the result is passed to the chain of .then() handlers with the below work flow,

 1. The initial promise resolves in 1 second,
 2. After that `.then` handler is called by logging the result(1) and then return a promise with the value of result \* 2.
 3. After that the value passed to the next `.then` handler by logging the result(2) and return a promise with result \* 3.
 4. Finally the value passed to the last `.then` handler by logging the result(6) and return a promise with result \* 4.

---

## What is promise.all

- id: sudheerj-js-065
- tags: javascript, what-is-promise-all
- level: junior

`Promise.all()` is a built-in JavaScript method used to handle multiple asynchronous operations together. It accepts an iterable of promises (usually an array) and returns a single promise that resolves only when all the input promises have successfully resolved.

 If any one of the promises rejects, the whole `Promise.all()` call rejects immediately and the error is passed to the `.catch()` block. The result array contains values in the same order as the input promises, even if they finish at different times.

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

 Let's consider a case where one promise rejects:

    ```javascript
    Promise.all([
      Promise.resolve("A"),
      Promise.reject(new Error("Request failed")),
      Promise.resolve("C"),
    ])
      .then((values) => console.log(values))
      .catch((error) => console.log(error.message)); // Request failed
    ```

 **Key points:**

 1. It waits for all promises to resolve.
 2. It rejects as soon as any promise fails.
 3. The output order matches the input order, not the completion order.
 4. Non-promise values are treated as resolved values automatically.

 `Promise.all()` is useful when you need to run multiple independent async tasks concurrently and continue only after all of them are done, such as fetching multiple API endpoints together.

---

## Does Promise.all() cancel the other Promises?

- id: sudheerj-js-066
- tags: javascript, does-promise-all-cancel-the-other-promis
- level: junior

No. `Promise.all()` does not cancel the other promises. It only waits for all of them to finish, and if any one rejects, the overall `Promise.all()` call rejects immediately.

 A JavaScript promise does not have a built-in cancel API. Once a promise starts, it keeps running unless the underlying async operation supports cancellation on its own. For example, `fetch()` supports cancellation using `AbortController`.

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

 In the example above, if `requestB` rejects, `Promise.all()` rejects, but `requestA` and `requestC` are not automatically canceled. They continue unless you explicitly abort them using the underlying API or custom logic.

 **How to cancel async work:**

 1. Use an API that supports cancellation, such as `fetch()` with `AbortController`.
 2. For custom promises, you can add a `cancel()` method or a flag to stop work internally.
 3. If the work is not cancelable, the promise cannot be truly canceled from outside.

 **Note:** `Promise.all()` is about aggregation, not cancellation. It waits for all promises to settle, but it does not stop the other async operations by itself.

 

### What is the difference between `return` and `return await` in async functions

 In an `async` function, `return value` simply returns the value or promise. If the value is a rejected promise, the rejection is not caught by a surrounding `try/catch` unless you `await` it first.

 `return await value` pauses the function until the promise settles, so a `try/catch` around it can handle errors properly.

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

 Output:

    ```javascript
    outside catch: Something failed
    Caught inside the function: Something failed
    withAwait result: fallback
    ```

 In short:

 - `return promise` returns the promise without waiting for it.
 - `return await promise` waits for the promise and allows the surrounding `try/catch` to catch errors.

 `return await` is especially useful when you want to clean up or handle the error inside the same async function before it exits.

---

## What is the purpose of the race method in promise

- id: sudheerj-js-067
- tags: javascript, what-is-the-purpose-of-the-race-method-i
- level: junior

Promise.race() method will return the promise instance which is firstly resolved or rejected. Let's take an example of race() method where promise2 is resolved first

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

## What is a strict mode in javascript

- id: sudheerj-js-068
- tags: javascript, what-is-a-strict-mode-in-javascript
- level: junior

JavaScript’s "use strict" directive is used to opt into a stricter parsing and error-handling mode for your scripts or functions. It helps catch common bugs, makes your code more secure, and prepares it for future versions of JavaScript.

 Strict Mode is a new feature in ECMAScript 5 that allows you to place a program, or a function, in a “strict” operating context. This way it prevents certain actions from being taken and throws more exceptions. The literal expression `"use strict";` instructs the browser to use the javascript code in the Strict mode. This also enables block-scoped variables.

---

## Why do you need strict mode

- id: sudheerj-js-069
- tags: javascript, why-do-you-need-strict-mode
- level: junior

Strict mode is useful to write "secure" JavaScript by notifying "bad syntax" into real errors. For example, it eliminates accidentally creating a global variable by throwing an error and also throws an error for assignment to a non-writable property, a getter-only property, a non-existing property, a non-existing variable, or a non-existing object.

---

## How do you declare strict mode

- id: sudheerj-js-070
- tags: javascript, how-do-you-declare-strict-mode
- level: junior

The strict mode is declared by adding "use strict"; to the beginning of a script or a function.
 If declared at the beginning of a script, it has global scope.

    ```javascript
    "use strict";
    x = 3.14; // This will cause an error because x is not declared
    ```

 and if you declare inside a function, it has local scope

    ```javascript
    x = 3.14; // This will not cause an error.
    myFunction();

    function myFunction() {
      "use strict";
      y = 3.14; // This will cause an error
    }
    ```

---

## What is the purpose of double exclamation

- id: sudheerj-js-071
- tags: javascript, what-is-the-purpose-of-double-exclamatio
- level: junior

The double exclamation or negation(!!) ensures the resulting type is a boolean. If it was falsey (e.g. 0, null, undefined, etc.), it will be false, otherwise, it will be true.
 For example, you can test IE version using this expression as below,

    ```javascript
    let isIE8 = false;
    isIE8 = !!navigator.userAgent.match(/MSIE 8.0/);
    console.log(isIE8); // returns true or false
    ```

 If you don't use this expression then it returns the original value.

    ```javascript
    console.log(navigator.userAgent.match(/MSIE 8.0/)); // returns either an Array or null
    ```

 **Note:** The expression !! is not an operator, but it is just twice of ! operator.

---

## What is the purpose of the delete operator

- id: sudheerj-js-072
- tags: javascript, what-is-the-purpose-of-the-delete-operat
- level: junior

The delete operator is used to delete the property as well as its value.

    ```javascript
    var user = { firstName: "John", lastName: "Doe", age: 20 };
    delete user.age;

    console.log(user); // {firstName: "John", lastName:"Doe"}
    ```

---

## What is typeof operator

- id: sudheerj-js-073
- tags: javascript, what-is-typeof-operator
- level: junior

You can use the JavaScript typeof operator to find the type of a JavaScript variable. It returns the type of a variable or an expression.

    ```javascript
    typeof "John Abraham"; // Returns "string"
    typeof (1 + 2); // Returns "number"
    typeof [1, 2, 3]; // Returns "object" because all arrays are also objects
    ```

---

## What is undefined property

- id: sudheerj-js-074
- tags: javascript, what-is-undefined-property
- level: junior

The undefined property indicates that a variable has not been assigned a value, or declared but not initialized at all. The type of undefined value is undefined too.

    ```javascript
    var user; // Value is undefined, type is undefined
    console.log(typeof user); //undefined
    ```

 Any variable can be emptied by setting the value to undefined.

    ```javascript
    user = undefined;
    ```

---

## What is null value

- id: sudheerj-js-075
- tags: javascript, what-is-null-value
- level: junior

The value null represents the intentional absence of any object value. It is one of JavaScript's primitive values. The type of null value is object.
 You can empty the variable by setting the value to null.

    ```javascript
    var user = null;
    console.log(typeof user); //object
    ```

---

## What is the difference between null and undefined

- id: sudheerj-js-076
- tags: javascript, what-is-the-difference-between-null-and-
- level: junior

Below are the main differences between null and undefined,

 | Null | Undefined |
 | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
 | It is an assignment value which indicates that variable points to no object. | It is not an assignment value where a variable has been declared but has not yet been assigned a value. |
 | Type of null is object | Type of undefined is undefined |
 | The null value is a primitive value that represents the null, empty, or non-existent reference. | The undefined value is a primitive value used when a variable has not been assigned a value. |
 | Indicates the absence of a value for a variable | Indicates absence of variable itself |
 | Converted to zero (0) while performing primitive operations | Converted to NaN while performing primitive operations |

---

## What is eval

- id: sudheerj-js-077
- tags: javascript, what-is-eval
- level: junior

The eval() function evaluates JavaScript code represented as a string. The string can be a JavaScript expression, variable, statement, or sequence of statements.

    ```javascript
    console.log(eval("1 + 2")); //  3
    ```

---

## What is the difference between window and document

- id: sudheerj-js-078
- tags: javascript, what-is-the-difference-between-window-an
- level: junior

Below are the main differences between window and document,

 | Window | Document |
 | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
 | It is the root level element in any web page | It is the direct child of the window object. This is also known as Document Object Model (DOM) |
 | By default window object is available implicitly in the page | You can access it via window.document or document. |
 | It has methods like alert(), confirm() and properties like document, location | It provides methods like getElementById, getElementsByTagName, createElement etc |

---

## How do you access history in javascript

- id: sudheerj-js-079
- tags: javascript, how-do-you-access-history-in-javascript
- level: junior

The window.history object contains the browser's history. You can load previous and next URLs in the history using back() and next() methods.

    ```javascript
    function goBack() {
      window.history.back();
    }
    function goForward() {
      window.history.forward();
    }
    ```

 **Note:** You can also access history without window prefix.

---

## How do you detect caps lock key turned on or not

- id: sudheerj-js-080
- tags: javascript, how-do-you-detect-caps-lock-key-turned-o
- level: junior

The `mouseEvent getModifierState()` is used to return a boolean value that indicates whether the specified modifier key is activated or not. The modifiers such as CapsLock, ScrollLock and NumLock are activated when they are clicked, and deactivated when they are clicked again.

 Let's take an input element to detect the CapsLock on/off behavior with an example:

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

## What is isNaN

- id: sudheerj-js-081
- tags: javascript, what-is-isnan
- level: junior

The isNaN() function is used to determine whether a value is an illegal number (Not-a-Number) or not. i.e, This function returns true if the value equates to NaN. Otherwise it returns false.

    ```javascript
    isNaN("Hello"); //true
    isNaN("100"); //false
    ```

---

## What are the differences between undeclared and undefined variables

- id: sudheerj-js-082
- tags: javascript, what-are-the-differences-between-undecla
- level: junior

Below are the major differences between undeclared(not defined) and undefined variables,

 | undeclared | undefined |
 | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
 | These variables do not exist in a program and are not declared | These variables declared in the program but have not assigned any value |
 | If you try to read the value of an undeclared variable, then a runtime error is encountered | If you try to read the value of an undefined variable, an undefined value is returned. |

    ```javascript
    var a;
    a; // yields undefined

    b; // Throws runtime error like "Uncaught ReferenceError: b is not defined"
    ```
 This can be confusing, because it says `not defined` instead of `not declared` (Chrome)

---

## What are global variables

- id: sudheerj-js-083
- tags: javascript, what-are-global-variables
- level: junior

Global variables are those that are available throughout the length of the code without any scope. The var keyword is used to declare a local variable but if you omit it then it will become global variable

    ```javascript
    msg = "Hello"; // var is missing, it becomes global variable
    ```

---

## What are the problems with global variables

- id: sudheerj-js-084
- tags: javascript, what-are-the-problems-with-global-variab
- level: junior

The problem with global variables is the conflict of variable names of local and global scope. It is also difficult to debug and test the code that relies on global variables.

---

## What is NaN property

- id: sudheerj-js-085
- tags: javascript, what-is-nan-property
- level: junior

The NaN property is a global property that represents "Not-a-Number" value. i.e, It indicates that a value is not a legal number. It is very rare to use NaN in a program but it can be used as return value for few cases

    ```javascript
    Math.sqrt(-1);
    parseInt("Hello");
    ```

---

## What is the purpose of isFinite function

- id: sudheerj-js-086
- tags: javascript, what-is-the-purpose-of-isfinite-function
- level: junior

The isFinite() function is used to determine whether a number is a finite, legal number. It returns false if the value is +infinity, -infinity, or NaN (Not-a-Number), otherwise it returns true.

    ```javascript
    isFinite(Infinity); // false
    isFinite(NaN); // false
    isFinite(-Infinity); // false

    isFinite(100); // true
    ```

---

## What is an event flow

- id: sudheerj-js-087
- tags: javascript, what-is-an-event-flow
- level: junior

Event flow refers to the order in which events are handled in the browser when a user interacts with elements on a webpage like clicking, typing, hovering, etc.

 When you click an element that is nested in various other elements, before your click actually reaches its destination, or target element, it must trigger the click event for each of its parent elements first, starting at the top with the global window object.

 Hence, there are three phases in JavaScript’s event flow:

 1. Event Capturing(Top to Bottom): The event starts from the window/document and moves down the DOM tree toward the target element.
 2. Target phase: The event reaches the target element — the element that was actually interacted with.
 3. Event Bubbling(Bottom to Top): The event then bubbles back up from the target element to the root.

---

## What is event capturing

- id: sudheerj-js-088
- tags: javascript, what-is-event-capturing
- level: junior

Event capturing is a phase of event propagation in which an event is first intercepted by the outermost ancestor element, then travels downward through the DOM hierarchy until it reaches the target (innermost) element.

 To handle events during the capturing phase, you need to pass `true` as the third argument to the `addEventListener` method.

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

## What is event bubbling

- id: sudheerj-js-089
- tags: javascript, what-is-event-bubbling
- level: junior

Event bubbling is a type of event propagation in which an event first triggers on the innermost target element (the one the user interacted with), and then bubbles up through its ancestors in the DOM hierarchy — eventually reaching the outermost elements, like the document or window.

 By default, event listeners in JavaScript are triggered during the bubbling phase, unless specified otherwise.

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

 Here, at first, the event triggers on the child button. Thereafter it bubbles up and triggers the parent div's event handler.

---

## How do you submit a form using JavaScript

- id: sudheerj-js-090
- tags: javascript, how-do-you-submit-a-form-using-javascrip
- level: junior

You can submit a form using `document.forms[0].submit()`. All the form input's information is submitted using onsubmit event handler

    ```javascript
    function submit() {
      document.forms[0].submit();
    }
    ```

---

## How do you find operating system details

- id: sudheerj-js-091
- tags: javascript, how-do-you-find-operating-system-details
- level: junior

The window.navigator object contains information about the visitor's browser OS details. Some of the OS properties are available under platform property,

    ```javascript
    console.log(navigator.platform);
    ```

---

## What is the difference between document load and DOMContentLoaded events

- id: sudheerj-js-092
- tags: javascript, what-is-the-difference-between-document-
- level: junior

The `DOMContentLoaded` event is fired when the initial HTML document has been completely loaded and parsed, without waiting for assets(stylesheets, images, and subframes) to finish loading. Whereas The load event is fired when the whole page has loaded, including all dependent resources(stylesheets, images).

---

## What is the difference between native, host and user objects

- id: sudheerj-js-093
- tags: javascript, what-is-the-difference-between-native-ho
- level: junior

`Native objects` are objects that are part of the JavaScript language defined by the ECMAScript specification. For example, String, Math, RegExp, Object, Function etc core objects defined in the ECMAScript spec.
 `Host objects` are objects provided by the browser or runtime environment (Node).

 For example, window, XmlHttpRequest, DOM nodes etc are considered as host objects.
 `User objects` are objects defined in the javascript code. For example, User objects created for profile information.

---

## What are the tools or techniques used for debugging JavaScript code

- id: sudheerj-js-094
- tags: javascript, what-are-the-tools-or-techniques-used-fo
- level: junior

You can use below tools or techniques for debugging javascript

 1. Chrome Devtools
 2. debugger statement
 3. Good old console.log statement

---

## What are the pros and cons of promises over callbacks

- id: sudheerj-js-095
- tags: javascript, what-are-the-pros-and-cons-of-promises-o
- level: junior

Below are the list of pros and cons of promises over callbacks,

 **Pros:**

 1. It avoids callback hell which is unreadable
 2. Easy to write sequential asynchronous code with .then()
 3. Easy to write parallel asynchronous code with Promise.all()
 4. Solves some of the common problems of callbacks(call the callback too late, too early, many times and swallow errors/exceptions)

 **Cons:**

 5. It makes little complex code
 6. You need to load a polyfill if ES6 is not supported

---

## What is the difference between an attribute and a property

- id: sudheerj-js-096
- tags: javascript, what-is-the-difference-between-an-attrib
- level: junior

Attributes are defined on the HTML markup whereas properties are defined on the DOM. For example, the below HTML element has 2 attributes: `type` and `value`,

    ```javascript
    <input type="text" value="Name:">
    ```

 You can retrieve the attribute value as below, for example after typing "Good morning" into the input field:

    ```javascript
    const input = document.querySelector("input");
    console.log(input.getAttribute("value")); // Good morning
    console.log(input.value); // Good morning
    ```

 And after you change the value of the text field to "Good evening", it becomes like

    ```javascript
    console.log(input.getAttribute("value")); // Good evening
    console.log(input.value); // Good evening
    ```

---

## What is same-origin policy

- id: sudheerj-js-097
- tags: javascript, what-is-same-origin-policy
- level: junior

The same-origin policy is a policy that prevents JavaScript from making requests across domain boundaries. An origin is defined as a combination of URI scheme, hostname, and port number. If you enable this policy then it prevents a malicious script on one page from obtaining access to sensitive data on another web page using Document Object Model(DOM).

---

## What is the purpose of void 0

- id: sudheerj-js-098
- tags: javascript, what-is-the-purpose-of-void-0
- level: junior

Void(0) is used to prevent the page from refreshing. This will be helpful to eliminate the unwanted side-effect, because it will return the undefined primitive value. It is commonly used for HTML documents that use href="JavaScript:Void(0);" within an ` ` element. i.e, when you click a link, the browser loads a new page or refreshes the same page. But this behavior will be prevented using this expression.
 For example, the below link notify the message without reloading the page

    ```javascript
    <a href="JavaScript:void(0);" onclick="alert('Well done!')">
      Click Me!
    </a>
    ```

---

## Is JavaScript a compiled or interpreted language

- id: sudheerj-js-099
- tags: javascript, is-javascript-a-compiled-or-interpreted-
- level: junior

JavaScript is an interpreted language, not a compiled language. An interpreter in the browser reads over the JavaScript code, interprets each line, and runs it. Nowadays modern browsers use a technology known as Just-In-Time (JIT) compilation, which compiles JavaScript to executable bytecode just as it is about to run.

---

## Is JavaScript a case-sensitive language

- id: sudheerj-js-100
- tags: javascript, is-javascript-a-case-sensitive-language
- level: junior

Yes, JavaScript is a case sensitive language. The language keywords, variables, function & object names, and any other identifiers must always be typed with a consistent capitalization of letters.

---

## Is there any relation between Java and JavaScript

- id: sudheerj-js-101
- tags: javascript, is-there-any-relation-between-java-and-j
- level: middle

No, they are entirely two different programming languages and have nothing to do with each other. But both of them are Object Oriented Programming languages and like many other languages, they follow similar syntax for basic features(if, else, for, switch, break, continue etc).

---

## What are events

- id: sudheerj-js-102
- tags: javascript, what-are-events
- level: junior

Events are "things" that happen to HTML elements. When JavaScript is used in HTML pages, JavaScript can `react` on these events. Some of the examples of HTML events are,

 1. Web page has finished loading
 2. Input field was changed
 3. Button was clicked

 Let's describe the behavior of click event for button element,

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

## Who created javascript

- id: sudheerj-js-103
- tags: javascript, who-created-javascript
- level: junior

JavaScript was created by Brendan Eich in 1995 during his time at Netscape Communications. Initially it was developed under the name `Mocha`, but later the language was officially called `LiveScript` when it first shipped in beta releases of Netscape.

---

## What is the use of preventDefault method

- id: sudheerj-js-104
- tags: javascript, what-is-the-use-of-preventdefault-method
- level: junior

The preventDefault() method cancels the event if it is cancelable, meaning that the default action or behaviour that belongs to the event will not occur. For example, prevent form submission when clicking on submit button and prevent opening the page URL when clicking on hyperlink are some common use cases.

      ```javascript
      document
        .getElementById("link")
        .addEventListener("click", function (event) {
          event.preventDefault();
        });
      ```

 **Note:** Remember that not all events are cancelable.

---

## What is the use of stopPropagation method

- id: sudheerj-js-105
- tags: javascript, what-is-the-use-of-stoppropagation-metho
- level: junior

The stopPropagation method is used to stop the event from bubbling up the event chain. For example, the below nested divs with stopPropagation method prevents default event propagation when clicking on nested div(Div1)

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

## What are the steps involved in return false usage

- id: sudheerj-js-106
- tags: javascript, what-are-the-steps-involved-in-return-fa
- level: junior

The return false statement in event handlers performs the below steps,

 1. First it stops the browser's default action or behaviour.
 2. It prevents the event from propagating the DOM
 3. Stops callback execution and returns immediately when called.

---

## What is BOM

- id: sudheerj-js-107
- tags: javascript, what-is-bom
- level: junior

The Browser Object Model (BOM) allows JavaScript to "talk to" the browser. It consists of the objects navigator, history, screen, location and document which are children of the window. The Browser Object Model is not standardized and can change based on different browsers.

 ![Screenshot](images/bom.png)

---

## What is the use of setTimeout

- id: sudheerj-js-108
- tags: javascript, what-is-the-use-of-settimeout
- level: junior

The setTimeout() method is used to call a function or evaluate an expression after a specified number of milliseconds. For example, let's log a message after 2 seconds using setTimeout method,

      ```javascript
      setTimeout(function () {
        console.log("Good morning");
      }, 2000);
      ```

---

## What is the use of setInterval

- id: sudheerj-js-109
- tags: javascript, what-is-the-use-of-setinterval
- level: junior

The setInterval() method is used to call a function or evaluate an expression at specified intervals (in milliseconds). For example, let's log a message after 2 seconds using setInterval method,

      ```javascript
      setInterval(function () {
        console.log("Good morning");
      }, 2000);
      ```

---

## Why is JavaScript treated as Single threaded

- id: sudheerj-js-110
- tags: javascript, why-is-javascript-treated-as-single-thre
- level: middle

JavaScript is a single-threaded language. Because the language specification does not allow the programmer to write code so that the interpreter can run parts of it in parallel in multiple threads or processes. Whereas languages like java, go, C++ can make multi-threaded and multi-process programs.

---

## What is an event delegation

- id: sudheerj-js-111
- tags: javascript, what-is-an-event-delegation
- level: junior

Event delegation is a technique where you attach **one event listener to a parent element** instead of adding listeners to each child element. It works because events bubble up from the target element to its parents.

 For example, if you wanted to detect field changes inside a specific form, you can use event delegation technique,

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

## What is ECMAScript

- id: sudheerj-js-112
- tags: javascript, what-is-ecmascript
- level: junior

ECMAScript is the scripting language that forms the basis of JavaScript. ECMAScript standardized by the ECMA International standards organization in the ECMA-262 and ECMA-402 specifications. The first edition of ECMAScript was released in 1997.

---

## What is JSON

- id: sudheerj-js-113
- tags: javascript, what-is-json
- level: junior

JSON (JavaScript Object Notation) is a lightweight format that is used for data interchanging. It is based on a subset of JavaScript language in the way objects are built in JavaScript.

---

## What are the syntax rules of JSON

- id: sudheerj-js-114
- tags: javascript, what-are-the-syntax-rules-of-json
- level: junior

Below are the list of syntax rules of JSON

 1. The data is in name/value pairs
 2. The data is separated by commas
 3. Curly braces hold objects
 4. Square brackets hold arrays

---

## What is the purpose JSON stringify

- id: sudheerj-js-115
- tags: javascript, what-is-the-purpose-json-stringify
- level: junior

When sending data to a web server, the data has to be in a string format. You can achieve this by converting JSON object into a string using stringify() method.

      ```javascript
      var userJSON = { name: "John", age: 31 };
      var userString = JSON.stringify(userJSON);
      console.log(userString); //"{"name":"John","age":31}"
      ```

---

## How do you parse JSON string

- id: sudheerj-js-116
- tags: javascript, how-do-you-parse-json-string
- level: junior

When receiving the data from a web server, the data is always in a string format. But you can convert this string value to a javascript object using parse() method.

      ```javascript
      var userString = '{"name":"John","age":31}';
      var userJSON = JSON.parse(userString);
      console.log(userJSON); // {name: "John", age: 31}
      ```

---

## Why do you need JSON

- id: sudheerj-js-117
- tags: javascript, why-do-you-need-json
- level: junior

When exchanging data between a browser and a server, the data can only be text. Since JSON is text only, it can easily be sent to and from a server, and used as a data format by any programming language.

---

## What are PWAs

- id: sudheerj-js-118
- tags: javascript, what-are-pwas
- level: senior

Progressive web applications (PWAs) are a type of mobile app delivered through the web, built using common web technologies including HTML, CSS and JavaScript. These PWAs are deployed to servers, accessible through URLs, and indexed by search engines.

---

## What is the purpose of clearTimeout method

- id: sudheerj-js-119
- tags: javascript, what-is-the-purpose-of-cleartimeout-meth
- level: junior

The clearTimeout() function is used in javascript to clear the timeout which has been set by setTimeout()function before that. i.e, The return value of setTimeout() function is stored in a variable and it’s passed into the clearTimeout() function to clear the timer.

 For example, the below setTimeout method is used to display the message after 3 seconds. This timeout can be cleared by the clearTimeout() method.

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

## What is the purpose of clearInterval method

- id: sudheerj-js-120
- tags: javascript, what-is-the-purpose-of-clearinterval-met
- level: junior

The clearInterval() function is used in javascript to clear the interval which has been set by setInterval() function. i.e, The return value returned by setInterval() function is stored in a variable and it’s passed into the clearInterval() function to clear the interval.

 For example, the below setInterval method is used to display the message for every 3 seconds. This interval can be cleared by the clearInterval() method.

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

## How do you redirect new page in javascript

- id: sudheerj-js-121
- tags: javascript, how-do-you-redirect-new-page-in-javascri
- level: middle

In vanilla javascript, you can redirect to a new page using the `location` property of window object. The syntax would be as follows,

      ```javascript
      function redirect() {
        window.location.href = "newPage.html";
      }
      ```

---

## How do you check whether a string contains a substring

- id: sudheerj-js-122
- tags: javascript, how-do-you-check-whether-a-string-contai
- level: middle

There are 3 possible ways to check whether a string contains a substring or not,

 1. **Using includes:** ES6 provided `String.prototype.includes` method to test a string contains a substring

      ```javascript
      var mainString = "hello",
        subString = "hell";
      mainString.includes(subString);
      ```

 2. **Using indexOf:** In an ES5 or older environment, you can use `String.prototype.indexOf` which returns the index of a substring. If the index value is not equal to -1 then it means the substring exists in the main string.

      ```javascript
      var mainString = "hello",
        subString = "hell";
      mainString.indexOf(subString) !== -1;
      ```

 3. **Using RegEx:** The advanced solution is using Regular expression's test method(`RegExp.test`), which allows for testing for against regular expressions

      ```javascript
      var mainString = "hello",
        regex = /hell/;
      regex.test(mainString);
      ```

---

## How do you validate an email in javascript

- id: sudheerj-js-123
- tags: javascript, how-do-you-validate-an-email-in-javascri
- level: middle

You can validate an email in javascript using regular expressions. It is recommended to do validations on the server side instead of the client side. Because the javascript can be disabled on the client side.

      ```javascript
      function validateEmail(email) {
        var re =
          /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
      }
      ```

 

 The above regular expression accepts unicode characters.

---

## How do you get the current url with javascript

- id: sudheerj-js-124
- tags: javascript, how-do-you-get-the-current-url-with-java
- level: middle

You can use `window.location.href` expression to get the current url path and you can use the same expression for updating the URL too. You can also use `document.URL` for read-only purposes but this solution has issues in FF.

      ```javascript
      console.log("location.href", window.location.href); // Returns full URL
      ```

---

## What are the various url properties of location object

- id: sudheerj-js-125
- tags: javascript, what-are-the-various-url-properties-of-l
- level: junior

The below `Location` object properties can be used to access URL components of the page,

 1. href - The entire URL
 2. protocol - The protocol of the URL
 3. host - The hostname and port of the URL
 4. hostname - The hostname of the URL
 5. port - The port number in the URL
 6. pathname - The path name of the URL
 7. search - The query portion of the URL
 8. hash - The anchor portion of the URL

---

## How do you get query string values in javascript

- id: sudheerj-js-126
- tags: javascript, how-do-you-get-query-string-values-in-ja
- level: middle

You can use URLSearchParams to get query string values in javascript. Let's see an example to get the client code value from URL query string,

      ```javascript
      const urlParams = new URLSearchParams(window.location.search);
      const clientCode = urlParams.get("clientCode");
      ```

---

## How do you check if a key exists in an object

- id: sudheerj-js-127
- tags: javascript, how-do-you-check-if-a-key-exists-in-an-o
- level: middle

You can check whether a key exists in an object or not using three approaches,

 1. **Using in operator:** You can use the in operator whether a key exists in an object or not

         ```javascript
         "key" in obj;
         ```

 and If you want to check if a key doesn't exist, remember to use parenthesis,

         ```javascript
         !("key" in obj);
         ```

 2. **Using hasOwnProperty method:** You can use `hasOwnProperty` to particularly test for properties of the object instance (and not inherited properties)

         ```javascript
         obj.hasOwnProperty("key"); // true
         ```

 3. **Using undefined comparison:** If you access a non-existing property from an object, the result is undefined. Let’s compare the properties against undefined to determine the existence of the property.

         ```javascript
         const user = {
           name: "John",
         };

         console.log(user.name !== undefined); // true
         console.log(user.nickName !== undefined); // false
         ```

---

## How do you loop through or enumerate javascript object

- id: sudheerj-js-128
- tags: javascript, how-do-you-loop-through-or-enumerate-jav
- level: middle

You can use the `for-in` loop to loop through javascript object. You can also make sure that the key you get is an actual property of an object, and doesn't come from the prototype using `hasOwnProperty` method.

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

## How do you test for an empty object

- id: sudheerj-js-129
- tags: javascript, how-do-you-test-for-an-empty-object
- level: middle

There are different solutions based on ECMAScript versions

 1. **Using Object entries(ECMA 7+):** You can use object entries length along with constructor type.

      ```javascript
      Object.entries(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well
      ```

 2. **Using Object keys(ECMA 5+):** You can use object keys length along with constructor type.

      ```javascript
      Object.keys(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well
      ```

 3. **Using for-in with hasOwnProperty(Pre-ECMA 5):** You can use a for-in loop along with hasOwnProperty.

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

## What is an arguments object

- id: sudheerj-js-130
- tags: javascript, what-is-an-arguments-object
- level: junior

The arguments object is an Array-like object accessible inside functions that contains the values of the arguments passed to that function. For example, let's see how to use arguments object inside sum function,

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

 **Note:** You can't apply array methods on arguments object. But you can convert into a regular array as below.

      ```javascript
      var argsArray = Array.prototype.slice.call(arguments);
      ```

---

## How do you make first letter of the string in an uppercase

- id: sudheerj-js-131
- tags: javascript, how-do-you-make-first-letter-of-the-stri
- level: middle

You can create a function which uses a chain of string methods such as charAt, toUpperCase and slice methods to generate a string with the first letter in uppercase.

      ```javascript
      function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
      }
      ```

---

## What are the pros and cons of for loops

- id: sudheerj-js-132
- tags: javascript, what-are-the-pros-and-cons-of-for-loops
- level: junior

The for-loop is a commonly used iteration syntax in javascript. It has both pros and cons

 #### Pros

 1. Works on every environment
 2. You can use break and continue flow control statements

 #### Cons

 3. Too verbose
 4. Imperative
 5. You might face off-by-one errors.

---

## How do you display the current date in javascript

- id: sudheerj-js-133
- tags: javascript, how-do-you-display-the-current-date-in-j
- level: middle

You can use `new Date()` to generate a new Date object containing the current date and time. For example, let's display the current date in mm/dd/yyyy

      ```javascript
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, "0");
      var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
      var yyyy = today.getFullYear();

      today = mm + "/" + dd + "/" + yyyy;
      document.write(today);
      ```

---

## How do you compare two date objects

- id: sudheerj-js-134
- tags: javascript, how-do-you-compare-two-date-objects
- level: middle

You need to use date.getTime() method in order to compare unix timestamp values

      ```javascript
      var d1 = new Date();
      var d2 = new Date(d1);
      console.log(d1.getTime() === d2.getTime()); //True
      console.log(d1 === d2); // False
      ```

---

## How do you check if a string starts with another string

- id: sudheerj-js-135
- tags: javascript, how-do-you-check-if-a-string-starts-with
- level: middle

You can use ECMAScript 6's `String.prototype.startsWith()` method to check if a string starts with another string or not. But it is not yet supported in all browsers. Let's see an example to see this usage,

      ```javascript
      "Good morning".startsWith("Good"); // true
      "Good morning".startsWith("morning"); // false
      ```

---

## How do you trim a string in javascript

- id: sudheerj-js-136
- tags: javascript, how-do-you-trim-a-string-in-javascript
- level: middle

JavaScript provided a trim method on string types to trim any whitespaces present at the beginning or ending of the string.

      ```javascript
      "  Hello World   ".trim(); //Hello World
      ```

 If your browser(<IE9) doesn't support this method then you can use below polyfill.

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

## How do you add a key value pair in javascript

- id: sudheerj-js-137
- tags: javascript, how-do-you-add-a-key-value-pair-in-javas
- level: middle

There are two possible solutions to add new properties to an object.

 Let's take a simple object to explain these solutions.

      ```javascript
      var object = {
        key1: value1,
        key2: value2,
      };
      ```

 1. **Using dot notation:** This solution is useful when you know the name of the property

      ```javascript
      object.key3 = "value3";
      ```

 2. **Using square bracket notation:** This solution is useful when the name of the property is dynamically determined or the key's name is non-JS like "user-name"

      ```javascript
      obj["key3"] = "value3";
      ```

---

## Is the !-- notation represents a special operator

- id: sudheerj-js-138
- tags: javascript, is-the-notation-represents-a-special-ope
- level: middle

No,that's not a special operator. But it is a combination of 2 standard operators one after the other,

 1. A logical not (!)
 2. A prefix decrement (--)

 At first, the value decremented by one and then tested to see if it is equal to zero or not for determining the truthy/falsy value.

---

## How do you assign default values to variables

- id: sudheerj-js-139
- tags: javascript, how-do-you-assign-default-values-to-vari
- level: middle

You can use the logical or operator `||` in an assignment expression to provide a default value. The syntax looks like as below,

      ```javascript
      var a = b || c;
      ```

 As per the above expression, variable 'a 'will get the value of 'c' only if 'b' is falsy (if is null, false, undefined, 0, empty string, or NaN), otherwise 'a' will get the value of 'b'.

---

## How do you define multiline strings

- id: sudheerj-js-140
- tags: javascript, how-do-you-define-multiline-strings
- level: middle

You can define multiline string literals using the '\n' character followed by line terminator('\').

      ```javascript
      var str = "This is a \n very lengthy \n sentence!";
      console.log(str);
      ```

 But if you have a space after the '\n' character, there will be indentation inconsistencies.

---

## What is an app shell model

- id: sudheerj-js-141
- tags: javascript, what-is-an-app-shell-model
- level: junior

An application shell (or app shell) architecture is one way to build a Progressive Web App that reliably and instantly loads on your users' screens, similar to what you see in native applications. It is useful for getting some initial HTML to the screen fast without a network.

---

## Can we define properties for functions

- id: sudheerj-js-142
- tags: javascript, can-we-define-properties-for-functions
- level: middle

Yes, we can define properties for functions because functions are also objects.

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

## What is the way to find the number of parameters expected by a function

- id: sudheerj-js-143
- tags: javascript, what-is-the-way-to-find-the-number-of-pa
- level: junior

You can use `function.length` syntax to find the number of parameters expected by a function. Let's take an example of `sum` function to calculate the sum of numbers,

      ```javascript
      function sum(num1, num2, num3, num4) {
        return num1 + num2 + num3 + num4;
      }
      sum.length; // 4 is the number of parameters expected.
      ```

---

## What is a polyfill

- id: sudheerj-js-144
- tags: javascript, what-is-a-polyfill
- level: senior

A polyfill is a piece of JS code used to provide modern functionality on older browsers that do not natively support it. For example, Silverlight plugin polyfill can be used to mimic the functionality of an HTML Canvas element on Microsoft Internet Explorer 7.

 There are two main polyfill libraries available,

 1. **Core.js**: It is a modular javascript library used for cutting-edge ECMAScript features.
 2. **Polyfill.io:** It provides polyfills that are required for browser needs.

---

## What are break and continue statements

- id: sudheerj-js-145
- tags: javascript, what-are-break-and-continue-statements
- level: junior

The break statement is used to "jump out" of a loop. i.e, It breaks the loop and continues executing the code after the loop.

      ```javascript
      for (i = 0; i < 10; i++) {
        if (i === 5) {
          break;
        }
        text += "Number: " + i + "<br>";
      }
      ```

 The continue statement is used to "jump over" one iteration in the loop. i.e, It breaks one iteration (in the loop), if a specified condition occurs, and continues with the next iteration in the loop.

      ```javascript
      for (i = 0; i < 10; i++) {
        if (i === 5) {
          continue;
        }
        text += "Number: " + i + "<br>";
      }
      ```

---

## What are js labels

- id: sudheerj-js-146
- tags: javascript, what-are-js-labels
- level: junior

The label statement allows us to name loops and blocks in JavaScript. We can then use these labels to refer back to the code later. For example, the below code with labels avoids printing the numbers when they are same,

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

## What are the benefits of keeping declarations at the top

- id: sudheerj-js-147
- tags: javascript, what-are-the-benefits-of-keeping-declara
- level: junior

It is recommended to keep all declarations at the top of each script or function. The benefits of doing this are,

 1. Gives cleaner code
 2. It provides a single place to look for local variables
 3. Easy to avoid unwanted global variables
 4. It reduces the possibility of unwanted re-declarations

---

## What are the benefits of initializing variables

- id: sudheerj-js-148
- tags: javascript, what-are-the-benefits-of-initializing-va
- level: junior

It is recommended to initialize variables because of the below benefits,

 1. It gives cleaner code
 2. It provides a single place to initialize variables
 3. Avoid undefined values in the code

---

## What are the recommendations to create new object

- id: sudheerj-js-149
- tags: javascript, what-are-the-recommendations-to-create-n
- level: junior

It is recommended to avoid creating new objects using `new Object()`. Instead you can initialize values based on it's type to create the objects.

 1. Assign {} instead of new Object()
 2. Assign "" instead of new String()
 3. Assign 0 instead of new Number()
 4. Assign false instead of new Boolean()
 5. Assign [] instead of new Array()
 6. Assign /()/ instead of new RegExp()
 7. Assign function (){} instead of new Function()

 You can define them as an example,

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

## How do you define JSON arrays

- id: sudheerj-js-150
- tags: javascript, how-do-you-define-json-arrays
- level: junior

JSON arrays are written inside square brackets and arrays contain javascript objects. For example, the JSON array of users would be as below,

      ```javascript
      "users":[
        {"firstName":"John", "lastName":"Abrahm"},
        {"firstName":"Anna", "lastName":"Smith"},
        {"firstName":"Shane", "lastName":"Warn"}
      ]
      ```

---

## How do you generate random integers

- id: sudheerj-js-151
- tags: javascript, how-do-you-generate-random-integers
- level: junior

You can use `Math.random()` with `Math.floor()` to return random integers. For example, if you want generate random integers between 1 to 10, the multiplication factor should be 10,

      ```javascript
      Math.floor(Math.random() * 10) + 1; // returns a random integer from 1 to 10
      Math.floor(Math.random() * 100) + 1; // returns a random integer from 1 to 100
      ```

 **Note:** `Math.random()` returns a random number between 0 (inclusive), and 1 (exclusive)

---

## Can you write a random integers function to print integers within a range

- id: sudheerj-js-152
- tags: javascript, can-you-write-a-random-integers-function
- level: junior

Yes, you can create a proper random function to return a random number between min and max (both included)

      ```javascript
      function randomInteger(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
      randomInteger(1, 100); // returns a random integer from 1 to 100
      randomInteger(1, 1000); // returns a random integer from 1 to 1000
      ```

---

## What is tree shaking

- id: sudheerj-js-153
- tags: javascript, what-is-tree-shaking
- level: senior

Tree shaking is a form of dead code elimination. It means that unused modules will not be included in the bundle during the build process and for that it relies on the static structure of ES2015 module syntax,( i.e. import and export). Initially this has been popularized by the ES2015 module bundler `rollup`, these days practically all bundlers use this technique.

---

## What is the need of tree shaking

- id: sudheerj-js-154
- tags: javascript, what-is-the-need-of-tree-shaking
- level: senior

Tree Shaking can significantly reduce the code size in any application. i.e, The less code we send over the wire the more performant the application will be. For example, if we just want to create a “Hello World” Application using SPA frameworks then it will take around a few MBs, but by tree shaking it can bring down the size to just a few hundred KBs. Tree shaking is implemented in Rollup and Webpack bundlers.

---

## Is it recommended to use eval

- id: sudheerj-js-155
- tags: javascript, is-it-recommended-to-use-eval
- level: junior

No, it allows arbitrary code to be run which causes a security problem. As we know that the eval() function is used to run text as code. In most of the cases, it should not be necessary to use it.

---

## What is a Regular Expression

- id: sudheerj-js-156
- tags: javascript, what-is-a-regular-expression
- level: junior

A regular expression is a sequence of characters that forms a search pattern. You can use this search pattern for searching data in a text. These can be used to perform all types of text search and text replace operations. Let's see the syntax format now,

      ```javascript
      /pattern/modifiers;
      ```

 For example, the regular expression or search pattern with case-insensitive username would be,

      ```javascript
      /John/i;
      ```

---

## What are the string methods that accept Regular expression

- id: sudheerj-js-157
- tags: javascript, what-are-the-string-methods-that-accept-
- level: junior

There are six string methods: `search()`, `replace()`, `replaceAll()`, `match()`, `matchAll()`, and `split()`.

 The `search()` method uses an expression to search for a match, and returns the position of the match.

      ```javascript
      var msg = "Hello John";
      var n = msg.search(/John/i); // 6
      ```

 The `replace()` and `replaceAll()` methods are used to return a modified string where the pattern is replaced.

      ```javascript
      var msg = "ball bat";
      var n1 = msg.replace(/b/i, "c"); // call bat
      var n2 = msg.replaceAll(/b/i, "c"); // call cat
      ```

 The `match()` and `matchAll()` methods are used to return the matches when matching a string against a regular expression.

      ```javascript
      var msg = "Hello John";
      var n1 = msg.match(/[A-Z]/g); // ["H", "J"]
      var n2 = msg.matchAll(/[A-Z]/g); // this returns an iterator
      ```

 The `split()` method is used to split a string into an array of substrings, and returns the new array.

      ```javascript
      var msg = "Hello John";
      var n = msg.split(/\s/); // ["Hello", "John"]
      ```

---

## What are modifiers in regular expression

- id: sudheerj-js-158
- tags: javascript, what-are-modifiers-in-regular-expression
- level: junior

Modifiers can be used to perform case-insensitive and global searches. Let's list some of the modifiers,

 | Modifier | Description |
 | -------- | ------------------------------------------------------- |
 | i | Perform case-insensitive matching |
 | g | Perform a global match rather than stops at first match |
 | m | Perform multiline matching |

 Let's take an example of global modifier,

      ```javascript
      var text = "Learn JS one by one";
      var pattern = /one/g;
      var result = text.match(pattern); // one,one
      ```

---

## What are regular expression patterns

- id: sudheerj-js-159
- tags: javascript, what-are-regular-expression-patterns
- level: junior

Regular Expressions provide a group of patterns in order to match characters. Basically they are categorized into 3 types,

 1. **Brackets:** These are used to find a range of characters.
 For example, below are some use cases,
 1. [abc]: Used to find any of the characters between the brackets(a,b,c)
 2. [0-9]: Used to find any of the digits between the brackets
 3. (a|b): Used to find any of the alternatives separated with |
 2. **Metacharacters:** These are characters with a special meaning.
 For example, below are some use cases,
 1. \\d: Used to find a digit
 2. \\s: Used to find a whitespace character
 3. \\b: Used to find a match at the beginning or ending of a word
 3. **Quantifiers:** These are useful to define quantities.
 For example, below are some use cases,
 1. n+: Used to find matches for any string that contains at least one n
 2. n\*: Used to find matches for any string that contains zero or more occurrences of n
 3. n?: Used to find matches for any string that contains zero or one occurrences of n

---

## What is a RegExp object

- id: sudheerj-js-160
- tags: javascript, what-is-a-regexp-object
- level: junior

RegExp object is a regular expression object with predefined properties and methods. Let's see the simple usage of RegExp object,

      ```javascript
      var regexp = new RegExp("\\w+");
      console.log(regexp);
      // expected output: /\w+/
      ```

---

## How do you search a string for a pattern

- id: sudheerj-js-161
- tags: javascript, how-do-you-search-a-string-for-a-pattern
- level: middle

You can use the `test()` method of regular expression in order to search a string for a pattern, and return true or false depending on the result.

      ```javascript
      var pattern = /you/;
      console.log(pattern.test("How are you?")); //true
      ```

---

## What is the purpose of exec method

- id: sudheerj-js-162
- tags: javascript, what-is-the-purpose-of-exec-method
- level: junior

The purpose of exec method is similar to test method but it executes a search for a match in a specified string and returns a result array, or null instead of returning true/false.

      ```javascript
      var pattern = /you/;
      console.log(pattern.exec("How are you?")); //["you", index: 8, input: "How are you?", groups: undefined]
      ```

---

## How do you change the style of a HTML element

- id: sudheerj-js-163
- tags: javascript, how-do-you-change-the-style-of-a-html-el
- level: middle

You can change inline style or classname of a HTML element using javascript DOM-manipulation

 1. **Using style property:** You can modify inline style using style property

      ```javascript
      document.getElementById("title").style.fontSize = "30px";
      ```

 2. **Using ClassName property:** It is easy to modify element class using className property

      ```javascript
      document.getElementById("title").className = "custom-title";
      ```

---

## What would be the result of 1+2+'3'

- id: sudheerj-js-164
- tags: javascript, what-would-be-the-result-of-1-2-3
- level: middle

The output is going to be `33`. Since `1` and `2` are numeric values, the result of the first two digits is going to be a numeric value `3`. The next digit is a string type value because of that the addition of numeric value `3` and string type value `3` is just going to be a concatenation value `33`. Other operations like `3 * '3'` do yield correct results because the string is coerced into a number.

---

## What is a debugger statement

- id: sudheerj-js-165
- tags: javascript, what-is-a-debugger-statement
- level: junior

The debugger statement invokes any available debugging functionality, such as setting a breakpoint. If no debugging functionality is available, this statement has no effect.
 For example, in the below function a debugger statement has been inserted. So
 execution is paused at the debugger statement just like a breakpoint in the script source.

      ```javascript
      function getProfile() {
        // code goes here
        debugger;
        // code goes here
      }
      ```

---

## What is the purpose of breakpoints in debugging

- id: sudheerj-js-166
- tags: javascript, what-is-the-purpose-of-breakpoints-in-de
- level: junior

You can set breakpoints in the javascript code once the debugger statement is executed and the debugger window pops up. At each breakpoint, javascript will stop executing, and let you examine the JavaScript values. After examining values, you can resume the execution of code using the play button.

---

## Can I use reserved words as identifiers

- id: sudheerj-js-167
- tags: javascript, can-i-use-reserved-words-as-identifiers
- level: middle

No, you cannot use the reserved words as variables, labels, object or function names. Let's see one simple example,

      ```javascript
      var else = "hello"; // Uncaught SyntaxError: Unexpected token else
      ```

---

## How do you detect a mobile browser

- id: sudheerj-js-168
- tags: javascript, how-do-you-detect-a-mobile-browser
- level: middle

You can use regex which returns a true or false value depending on whether or not the user is browsing with a mobile.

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

## How do you detect a mobile browser without regexp

- id: sudheerj-js-169
- tags: javascript, how-do-you-detect-a-mobile-browser-witho
- level: middle

You can detect mobile browsers by simply running through a list of devices and checking if the useragent matches anything. This is an alternative solution for RegExp usage,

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

## How do you get the image width and height using JS

- id: sudheerj-js-170
- tags: javascript, how-do-you-get-the-image-width-and-heigh
- level: middle

You can programmatically get the image and check the dimensions(width and height) using JavaScript.

      ```javascript
      var img = new Image();
      img.onload = function () {
        console.log(this.width + "x" + this.height);
      };
      img.src = "http://www.google.com/intl/en_ALL/images/logo.gif";
      ```

---

## How do you make synchronous HTTP request

- id: sudheerj-js-171
- tags: javascript, how-do-you-make-synchronous-http-request
- level: middle

Browsers provide an XMLHttpRequest object which can be used to make synchronous HTTP requests from JavaScript.

      ```javascript
      function httpGet(theUrl) {
        var xmlHttpReq = new XMLHttpRequest();
        xmlHttpReq.open("GET", theUrl, false); // false for synchronous request
        xmlHttpReq.send(null);
        return xmlHttpReq.responseText;
      }
      ```

---

## How do you make asynchronous HTTP request

- id: sudheerj-js-172
- tags: javascript, how-do-you-make-asynchronous-http-reques
- level: middle

Browsers provide an XMLHttpRequest object which can be used to make asynchronous HTTP requests from JavaScript by passing the 3rd parameter as true.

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

 Today this is considered deprecated, because an async `fetch` call (in browsers later than 2016) is simpler and more robust.

---

## How do you convert date to another timezone in javascript

- id: sudheerj-js-173
- tags: javascript, how-do-you-convert-date-to-another-timez
- level: middle

You can use the toLocaleString() method to convert dates in one timezone to another. For example, let's convert current date to British English timezone as below,

      ```javascript
      console.log(new Date().toLocaleString("en-GB", { timeZone: "UTC" })); //29/06/2019, 09:56:00
      ```

---

## What are the properties used to get size of window

- id: sudheerj-js-174
- tags: javascript, what-are-the-properties-used-to-get-size
- level: junior

You can use innerWidth, innerHeight, clientWidth, clientHeight properties of windows, document element and document body objects to find the size of a window. Let's use a combination of these properties to calculate the size of a window or document,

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

## What is a conditional operator in javascript

- id: sudheerj-js-175
- tags: javascript, what-is-a-conditional-operator-in-javasc
- level: junior

The conditional (ternary) operator is the only JavaScript operator that takes three operands which acts as a shortcut for `if` statements.

      ```javascript
      var isAuthenticated = false;
      console.log(
        isAuthenticated ? "Hello, welcome" : "Sorry, you are not authenticated"
      ); // Sorry, you are not authenticated
      ```

---

## Can you apply chaining on conditional operator

- id: sudheerj-js-176
- tags: javascript, can-you-apply-chaining-on-conditional-op
- level: middle

Yes, you can apply chaining on conditional operators similar to **`if … else if … else if … else`** chain. The syntax is going to be as below,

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

## What are the ways to execute javascript after a page load

- id: sudheerj-js-177
- tags: javascript, what-are-the-ways-to-execute-javascript-
- level: junior

You can execute javascript after page load in many different ways,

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

## What is the difference between proto and prototype

- id: sudheerj-js-178
- tags: javascript, what-is-the-difference-between-proto-and
- level: junior

The `__proto__` object is the actual object that is used in the lookup chain to resolve methods, etc. Whereas `prototype` is the object that is used to build `__proto__` when you create an object with the `new` operator (a special variant of a function call).

      ```javascript
      new Employee().__proto__ === Employee.prototype;
      new Employee().prototype === undefined;
      ```

 There are few more differences,

 | feature | Prototype | proto |
 | ---------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
 | Access | All function constructors have prototype properties. | All objects have \_\_proto\_\_ property |
 | Purpose | Used to reduce memory wastage with a single copy of function | Used in lookup chain to resolve methods, constructors etc. |
 | ECMAScript | Introduced in ES6 | Introduced in ES5 |
 | Usage | Frequently used | Rarely used |

---

## Can you give an example of when you really need a semicolon

- id: sudheerj-js-179
- tags: javascript, can-you-give-an-example-of-when-you-real
- level: middle

It is recommended to use semicolons after every statement in JavaScript. For example, in the below case (that is an IIFE = Immediately Invoked Function Expression) it throws an error ".. is not a function" at runtime due to missing semicolon.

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

 and it will be interpreted as

      ```javascript
      var fn = (function () {
        //...
      })(function () {
        //...
      })();
      ```

 In this case, we are passing the second function as an argument to the first function and then trying to call the result of the first function call as a function. Hence, the second function will fail with a "... is not a function" error at runtime.

---

## What is the freeze method

- id: sudheerj-js-180
- tags: javascript, what-is-the-freeze-method
- level: junior

The **`freeze()`** method is used to freeze an object. Freezing an object does not allow adding new properties to an object, prevents removing, and prevents changing the enumerability, configurability, or writability of existing properties. i.e. It returns the passed object and does not create a frozen copy.

      ```javascript
      const obj = {
        prop: 100,
      };

      Object.freeze(obj);
      obj.prop = 200; // Throws an error in strict mode

      console.log(obj.prop); //100
      ```

 Remember freezing is only applied to the top-level properties in objects but not for nested objects.
 For example, let's try to freeze user object which has employment details as nested object and observe that details have been changed.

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

 **Note:** It causes a TypeError if the argument passed is not an object.

---

## What is the purpose of the freeze method

- id: sudheerj-js-181
- tags: javascript, what-is-the-purpose-of-the-freeze-method
- level: junior

Below are the main benefits of using freeze method,

 1. It is used for freezing objects and arrays.
 2. It is used to make an object immutable.

---

## Why do I need to use the freeze method

- id: sudheerj-js-182
- tags: javascript, why-do-i-need-to-use-the-freeze-method
- level: middle

In the Object-oriented paradigm, an existing API contains certain elements that are not intended to be extended, modified, or re-used outside of their current context. Hence it works as the `final` keyword which is used in various languages.

---

## How do you detect a browser language preference

- id: sudheerj-js-183
- tags: javascript, how-do-you-detect-a-browser-language-pre
- level: middle

You can use the navigator object to detect a browser language preference as below,

      ```javascript
      var language =
        (navigator.languages && navigator.languages[0]) || // Chrome / Firefox
        navigator.language || // All browsers
        navigator.userLanguage; // IE <= 10

      console.log(language);
      ```

---

## How to convert a string to title case with javascript

- id: sudheerj-js-184
- tags: javascript, how-to-convert-a-string-to-title-case-wi
- level: middle

Title case means that the first letter of each word is capitalized. You can convert a string to title case using the below function,

      ```javascript
      function toTitleCase(str) {
        return str.replace(/\w\S*/g, function (txt) {
          return txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase();
        });
      }
      toTitleCase("good morning john"); // Good Morning John
      ```

---

## How do you detect if javascript is disabled on the page

- id: sudheerj-js-185
- tags: javascript, how-do-you-detect-if-javascript-is-disab
- level: middle

You can use the ` ` tag to detect whether JavaScript is disabled or not. The code block inside ` ` gets executed when JavaScript is disabled, and is typically used to display alternative content when the page is generated in JavaScript.

      ```javascript
      <script type="javascript">
          // JS related code goes here
      </script>
      <noscript>
          <a href="next_page.html?noJS=true">JavaScript is disabled in the page. Please click Next Page</a>
      </noscript>
      ```

---

## What are various operators supported by javascript

- id: sudheerj-js-186
- tags: javascript, what-are-various-operators-supported-by-
- level: junior

An operator is capable of manipulating(mathematical and logical computations) a certain value or operand. There are various operators supported by JavaScript as below,

 1. **Arithmetic Operators:** Includes + (Addition), – (Subtraction), \* (Multiplication), / (Division), % (Modulus), ++ (Increment) and – – (Decrement)
 2. **Comparison Operators:** Includes == (Equal), != (Not Equal), === (Equal with type), > (Greater than), >= (Greater than or Equal to), < (Less than), <= (Less than or Equal to)
 3. **Logical Operators:** Includes && (Logical AND), || (Logical OR), ! (Logical NOT)
 4. **Assignment Operators:** Includes = (Assignment Operator), += (Add and Assignment Operator), –= (Subtract and Assignment Operator), \*= (Multiply and Assignment), /= (Divide and Assignment), %= (Modules and Assignment)
 5. **Ternary Operators:** It includes conditional(: ?) Operator
 6. **typeof Operator:** It uses to find type of variable. The syntax looks like `typeof variable`

---

## What is a rest parameter

- id: sudheerj-js-187
- tags: javascript, what-is-a-rest-parameter
- level: junior

Rest parameter is an improved way to handle function parameters which allows us to represent an indefinite number of arguments as an array. The syntax would be as below,

      ```javascript
      function f(a, b, ...theArgs) {
        // ...
      }
      ```

 For example, let's take a sum example to calculate on dynamic number of parameters,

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

 **Note:** Rest parameter is added in ES2015 or ES6

---

## What happens if you do not use rest parameter as a last argument

- id: sudheerj-js-188
- tags: javascript, what-happens-if-you-do-not-use-rest-para
- level: middle

The rest parameter should be the last argument, as its job is to collect all the remaining arguments into an array. For example, if you define a function like below it doesn’t make any sense and will throw an error.

      ```javascript
      function someFunc(a,…b,c){
      //You code goes here
      return;
      }
      ```

---

## What are the bitwise operators available in javascript

- id: sudheerj-js-189
- tags: javascript, what-are-the-bitwise-operators-available
- level: junior

Below are the list of bitwise logical operators used in JavaScript

 1. Bitwise AND ( & )
 2. Bitwise OR ( | )
 3. Bitwise XOR ( ^ )
 4. Bitwise NOT ( ~ )
 5. Left Shift ( << )
 6. Sign Propagating Right Shift ( >> )
 7. Zero fill Right Shift ( >>> )

---

## What is a spread operator

- id: sudheerj-js-190
- tags: javascript, what-is-a-spread-operator
- level: junior

Spread operator allows iterables( arrays / objects / strings ) to be expanded into single arguments/elements. Let's take an example to see this behavior,

      ```javascript
      function calculateSum(x, y, z) {
        return x + y + z;
      }

      const numbers = [1, 2, 3];

      console.log(calculateSum(...numbers)); // 6
      ```

---

## How do you determine whether object is frozen or not

- id: sudheerj-js-191
- tags: javascript, how-do-you-determine-whether-object-is-f
- level: middle

`Object.isFrozen()` method is used to determine if an object is frozen or not.An object is frozen if all of the below conditions hold true,

 1. If it is not extensible.
 2. If all of its properties are non-configurable.
 3. If all its data properties are non-writable.
 The usage is going to be as follows,

      ```javascript
      const object = {
        property: "Welcome JS world",
      };
      Object.freeze(object);
      console.log(Object.isFrozen(object));
      ```

---

## How do you determine two values same or not using object

- id: sudheerj-js-192
- tags: javascript, how-do-you-determine-two-values-same-or-
- level: middle

The `Object.is()` method determines whether two values are the same value. For example, the usage with different types of values would be,

      ```javascript
      Object.is("hello", "hello"); // true
      Object.is(window, window); // true
      Object.is([], []); // false
      ```

 Two values are considered identical if one of the following holds:

 1. both undefined
 2. both null
 3. both true or both false
 4. both strings of the same length with the same characters in the same order
 5. both the same object (means both object have same reference)
 6. both numbers and
 both +0
 both -0
 both NaN
 both non-zero and both not NaN and both have the same value.

---

## What is the purpose of using object is method

- id: sudheerj-js-193
- tags: javascript, what-is-the-purpose-of-using-object-is-m
- level: junior

Some of the applications of Object's `is` method are follows,

 1. It is used for comparison of two strings.
 2. It is used for comparison of two numbers.
 3. It is used for comparing the polarity of two numbers.
 4. It is used for comparison of two objects.

---

## How do you copy properties from one object to other

- id: sudheerj-js-194
- tags: javascript, how-do-you-copy-properties-from-one-obje
- level: middle

You can use the `Object.assign()` method which is used to copy the values and properties from one or more source objects to a target object. It returns the target object which has properties and values copied from the source objects. The syntax would be as below,

      ```javascript
      Object.assign(target, ...sources);
      ```

 Let's take example with one source and one target object,

      ```javascript
      const target = { a: 1, b: 2 };
      const source = { b: 3, c: 4 };

      const returnedTarget = Object.assign(target, source);

      console.log(target); // { a: 1, b: 3, c: 4 }

      console.log(returnedTarget); // { a: 1, b: 3, c: 4 }
      ```

 As observed in the above code, there is a common property(`b`) from source to target so it's value has been overwritten.

---

## What are the applications of the assign method

- id: sudheerj-js-195
- tags: javascript, what-are-the-applications-of-the-assign-
- level: junior

Below are the some of main applications of `Object.assign()` method,

 1. It is used for cloning an object.
 2. It is used to merge objects with the same properties.

---

## What is a proxy object

- id: sudheerj-js-196
- tags: javascript, what-is-a-proxy-object
- level: senior

The Proxy object is used to define custom behavior for fundamental operations such as property lookup, assignment, enumeration, function invocation, etc.

 A proxy is created with two parameters: a target object which you want to proxy and a handler object which contains methods to intercept fundamental operations. The syntax would be as follows,

      ```javascript
      var p = new Proxy(target, handler);
      ```

 Let's take a look at below examples of proxy object and how the get method which customize the lookup behavior,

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

 In the above code, it uses `get` handler which define the behavior of the proxy when an operation is performed on it. These proxies are mainly used for some of the below cross-cutting concerns.

 1. Logging
 2. Authentication or Authorization
 3. Data binding and observables
 4. Function parameter validation

 **Note:** This feature was introduced with ES6.

---

## What is the purpose of the seal method

- id: sudheerj-js-197
- tags: javascript, what-is-the-purpose-of-the-seal-method
- level: junior

The `Object.seal()` method is used to seal an object, by preventing new properties from being added to it and marking all existing properties as non-configurable. But **values of present properties can still be changed as long as they are writable**. The next level of immutability would be the [`Object.freeze()`](#what-is-a-freeze-method) method. Let's see the below example to understand more about `seal()` method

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

## What are the applications of the seal method

- id: sudheerj-js-198
- tags: javascript, what-are-the-applications-of-the-seal-me
- level: junior

Below are the main applications of `Object.seal()` method,

 1. It is used for sealing objects and arrays.
 2. It is used to make properties of an object non-configurable.

---

## What are the differences between the freeze and seal methods

- id: sudheerj-js-199
- tags: javascript, what-are-the-differences-between-the-fre
- level: junior

If an object is frozen using the `Object.freeze()` method then its properties become immutable and no changes can be made in them whereas if an object is sealed using the `Object.seal()` method then the changes can be made in the existing properties of the object.

---

## How do you determine if an object is sealed or not

- id: sudheerj-js-200
- tags: javascript, how-do-you-determine-if-an-object-is-sea
- level: middle

The `Object.isSealed()` method is used to determine if an object is sealed or not. An object is sealed if all of the below conditions hold true

 1. If it is not extensible.
 2. If all of its properties are non-configurable.
 3. If it is not removable (but not necessarily non-writable).
 Let's see it in the action

      ```javascript
      const object = {
        property: "Hello, Good morning",
      };

      Object.seal(object); // Using seal() method to seal the object

      console.log(Object.isSealed(object)); // checking whether the object is sealed or not
      ```

---

## How do you get enumerable key and value pairs

- id: sudheerj-js-201
- tags: javascript, how-do-you-get-enumerable-key-and-value-
- level: middle

The `Object.entries()` method is used to return an array of a given object's own enumerable string-keyed property [key, value] pairs, in the same order as that provided by a `for...in` loop. Let's see the functionality of `object.entries()` method in an example,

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

 **Note:** The order is not guaranteed as object defined.

---

## What is the main difference between Object.values and Object.entries method

- id: sudheerj-js-202
- tags: javascript, what-is-the-main-difference-between-obje
- level: junior

The `Object.values()` method's behavior is similar to `Object.entries()` method but it returns an array of values instead [key,value] pairs.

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

## How can you get the list of keys of any object

- id: sudheerj-js-203
- tags: javascript, how-can-you-get-the-list-of-keys-of-any-
- level: middle

You can use the `Object.keys()` method which is used to return an array of a given object's own property names, in the same order as we get with a normal loop. For example, you can get the keys of a user object,

      ```javascript
      const user = {
        name: "John",
        gender: "male",
        age: 40,
      };

      console.log(Object.keys(user)); //['name', 'gender', 'age']
      ```

---

## How do you create an object with a prototype

- id: sudheerj-js-204
- tags: javascript, how-do-you-create-an-object-with-a-proto
- level: middle

The `Object.create()` method is used to create a new object with the specified prototype object and properties. i.e, It uses an existing object as the prototype of the newly created object. It returns a new object with the specified prototype object and properties.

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

## What is a WeakSet

- id: sudheerj-js-205
- tags: javascript, what-is-a-weakset
- level: senior

A `WeakSet` is used to store a collection of weakly(weak references) held objects. The syntax would be as follows,

      ```javascript
      new WeakSet([iterable]);
      ```

 Let's see the below example to explain it's behavior,

      ```javascript
      var ws = new WeakSet();
      var user = {};
      ws.add(user);
      ws.has(user); // true
      ws.delete(user); // removes user from the set
      ws.has(user); // false, user has been removed
      ```

---

## What are the differences between WeakSet and Set

- id: sudheerj-js-206
- tags: javascript, what-are-the-differences-between-weakset
- level: senior

The main difference is that references to objects in `Set` are strong while references to objects in `WeakSet` are weak. i.e, An object in `WeakSet` can be garbage collected if there is no other reference to it.
 Other differences are:

 1. `Set` can store any value whereas `WeakSet` can store only collections of objects
 2. `WeakSet` does not have size property unlike `Set`
 3. `WeakSet` does not have methods such as clear, keys, values, entries, forEach.
 4. `WeakSet` is not iterable.

---

## List down the collection of methods available on WeakSet

- id: sudheerj-js-207
- tags: javascript, list-down-the-collection-of-methods-avai
- level: senior

Below are the list of methods available on `WeakSet`,

 1. `add(value)`: A new object is appended with the given value
 2. `delete(value)`: Deletes the value from the collection.
 3. `has(value)`: It returns true if the value is present in the collection, otherwise it returns false.

 Let's see the functionality of all the above methods in an example,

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

## What is a WeakMap

- id: sudheerj-js-208
- tags: javascript, what-is-a-weakmap
- level: senior

A `WeakMap` object is a collection of key/value pairs in which the keys are weakly referenced. In this case, keys must be objects and the values can be arbitrary values. The syntax looks like the following:

      ```javascript
      new WeakMap([iterable]);
      ```

 Let's see the below example to explain it's behavior,

      ```javascript
      var ws = new WeakMap();
      var user = {};
      ws.set(user);
      ws.has(user); // true
      ws.delete(user); // removes user from the map
      ws.has(user); // false, user has been removed
      ```

---

## What are the differences between WeakMap and Map

- id: sudheerj-js-209
- tags: javascript, what-are-the-differences-between-weakmap
- level: senior

The main difference is that references to key objects in `Map` are strong while references to key objects in `WeakMap` are weak. i.e, A key object in `WeakMap` can be garbage collected if there is no other reference to it.
 Other differences are,

 1. `Map` can store any key type whereas `WeakMap` can store only collections of key objects
 2. `WeakMap` does not have size property unlike `Map`
 3. `WeakMap` does not have methods such as clear, keys, values, entries, forEach.
 4. `WeakMap` is not iterable.

---

## List down the collection of methods available on WeakMap

- id: sudheerj-js-210
- tags: javascript, list-down-the-collection-of-methods-avai
- level: senior

Below are the list of methods available on `WeakMap`,

 1. `set(key, value)`: Sets the value for the key in the `WeakMap` object. Returns the `WeakMap` object.
 2. `delete(key)`: Removes any value associated to the key.
 3. `has(key)`: Returns a Boolean asserting whether a value has been associated to the key in the `WeakMap` object or not.
 4. `get(key)`: Returns the value associated to the key, or undefined if there is none.
 Let's see the functionality of all the above methods in an example,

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

## What is the purpose of uneval

- id: sudheerj-js-211
- tags: javascript, what-is-the-purpose-of-uneval
- level: junior

The `uneval()` is an builtin function which is used to create a string representation of the source code of an Object. It is a top-level function and is not associated with any object. Let's see the below example to know more about it's functionality,

      ```javascript
      var a = 1;
      uneval(a); // returns a String containing 1
      uneval(function user() {}); // returns "(function user(){})"
      ```

 The `uneval()` function has been deprecated. It is recommended to use `toString()` for functions and `JSON.stringify()` for other cases.

      ```javascript
      function user() {}
      console.log(user.toString()); // returns "(function user(){})"
      ```

---

## How do you encode an URL

- id: sudheerj-js-212
- tags: javascript, how-do-you-encode-an-url
- level: middle

The `encodeURI()` function is used to encode complete URI which has special characters except (, / ? : @ & = + $ #) characters.

      ```javascript
      var uri = "https://mozilla.org/?x=шеллы";
      var encoded = encodeURI(uri);
      console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B
      ```

---

## How do you decode an URL

- id: sudheerj-js-213
- tags: javascript, how-do-you-decode-an-url
- level: middle

The `decodeURI()` function is used to decode a Uniform Resource Identifier (URI) previously created by `encodeURI()`.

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

## How do you print the contents of web page

- id: sudheerj-js-214
- tags: javascript, how-do-you-print-the-contents-of-web-pag
- level: middle

The `window` object provides a `print()` method which is used to print the contents of the current window. It opens a Print dialog box which lets you choose between various printing options. Let's see the usage of print method in an example,

      ```html
      <input type="button" value="Print" onclick="window.print()" />
      ```

 **Note:** In most browsers, it will block while the print dialog is open.

---

## What is the difference between uneval and eval

- id: sudheerj-js-215
- tags: javascript, what-is-the-difference-between-uneval-an
- level: junior

The `uneval` function returns the source of a given object; whereas the `eval` function does the opposite, by evaluating that source code in a different memory area. Let's see an example to clarify the difference,

      ```javascript
      var msg = uneval(function greeting() {
        return "Hello, Good morning";
      });
      var greeting = eval(msg);
      greeting(); // returns "Hello, Good morning"
      ```

---

## What is an anonymous function

- id: sudheerj-js-216
- tags: javascript, what-is-an-anonymous-function
- level: junior

An anonymous function is a function without a name! Anonymous functions are commonly assigned to a variable name or used as a callback function. The syntax would be as below,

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

 Let's see the above anonymous function in an example,

      ```javascript
      var x = function (a, b) {
        return a * b;
      };
      var z = x(5, 10);
      console.log(z); // 50
      ```

---

## What is the precedence order between local and global variables

- id: sudheerj-js-217
- tags: javascript, what-is-the-precedence-order-between-loc
- level: junior

A local variable takes precedence over a global variable with the same name. Let's see this behavior in an example.

      ```javascript
      var msg = "Good morning";
      function greeting() {
        msg = "Good Evening";
        console.log(msg); // Good Evening
      }
      greeting();
      ```

---

## What are javascript accessors

- id: sudheerj-js-218
- tags: javascript, what-are-javascript-accessors
- level: junior

ECMAScript 5 introduced javascript object accessors or computed properties through getters and setters. Getters uses the `get` keyword whereas Setters uses the `set` keyword.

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

## How do you define property on Object constructor

- id: sudheerj-js-219
- tags: javascript, how-do-you-define-property-on-object-con
- level: middle

The `Object.defineProperty()` static method is used to define a new property directly on an object, or modify an existing property on an object, and returns the object. Let's see an example to know how to define property,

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

## What is the difference between get and defineProperty

- id: sudheerj-js-220
- tags: javascript, what-is-the-difference-between-get-and-d
- level: junior

Both have similar results unless you use classes. If you use `get` the property will be defined on the prototype of the object whereas using `Object.defineProperty()` the property will be defined on the instance it is applied to.

---

## What are the advantages of Getters and Setters

- id: sudheerj-js-221
- tags: javascript, what-are-the-advantages-of-getters-and-s
- level: junior

Below are the list of benefits of Getters and Setters,

 1. They provide simpler syntax
 2. They are used for defining computed properties, or accessors in JS.
 3. Useful to provide equivalence relation between properties and methods
 4. They can provide better data quality
 5. Useful for doing things behind the scenes with the encapsulated logic.

---

## Can I add getters and setters using defineProperty method

- id: sudheerj-js-222
- tags: javascript, can-i-add-getters-and-setters-using-defi
- level: middle

Yes, You can use the `Object.defineProperty()` method to add Getters and Setters. For example, the below counter object uses increment, decrement, add and subtract properties,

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

## What is the purpose of switch-case

- id: sudheerj-js-223
- tags: javascript, what-is-the-purpose-of-switch-case
- level: junior

The `switch case` statement in JavaScript is used for decision making purposes. In a few cases, using the `switch case` statement is going to be more convenient than `if-else` statements. The syntax would be as below,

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

 The above multi-way branch statement provides an easy way to dispatch execution to different parts of code based on the value of the expression.

---

## What are the conventions to be followed for the usage of switch case

- id: sudheerj-js-224
- tags: javascript, what-are-the-conventions-to-be-followed-
- level: junior

Below are the list of conventions should be taken care,

 1. The expression can be of type either number or string.
 2. Duplicate values are not allowed for the expression.
 3. The default statement is optional. If the expression passed to switch does not match with any case value then the statement within default case will be executed.
 4. The break statement is used inside the switch to terminate a statement sequence.
 5. The break statement is optional. But if it is omitted, the execution will continue on into the next case.

---

## What are primitive data types

- id: sudheerj-js-225
- tags: javascript, what-are-primitive-data-types
- level: junior

A primitive data type is data that has a primitive value (which has no properties or methods). There are 7 types of primitive data types.

 1. string
 2. number
 3. boolean
 4. null
 5. undefined
 6. bigint
 7. symbol

---

## What are the different ways to access object properties

- id: sudheerj-js-226
- tags: javascript, what-are-the-different-ways-to-access-ob
- level: junior

There are 3 possible ways for accessing the property of an object.

 1. **Dot notation:** It uses dot for accessing the properties

      ```javascript
      objectName.property;
      ```

 2. **Square brackets notation:** It uses square brackets for property access

      ```javascript
      objectName["property"];
      ```

 3. **Expression notation:** It uses expression in the square brackets

      ```javascript
      objectName[expression];
      ```

---

## What are the function parameter rules

- id: sudheerj-js-227
- tags: javascript, what-are-the-function-parameter-rules
- level: junior

JavaScript functions follow below rules for parameters,

 1. The function definitions do not specify data types for parameters.
 2. Do not perform type checking on the passed arguments.
 3. Do not check the number of arguments received.
 i.e, The below function follows the above rules,

      ```javascript
      function functionName(parameter1, parameter2, parameter3) {
        console.log(parameter1); // 1
      }
      functionName(1);
      ```

---

## What is an error object

- id: sudheerj-js-228
- tags: javascript, what-is-an-error-object
- level: junior

An error object is a built in error object that provides error information when an error occurs. It has two properties: name and message. For example, the below function logs error details,

      ```javascript
      try {
        greeting("Welcome");
      } catch (err) {
        console.log(err.name + "<br>" + err.message);
      }
      ```

---

## When do you get a syntax error

- id: sudheerj-js-229
- tags: javascript, when-do-you-get-a-syntax-error
- level: middle

A SyntaxError is thrown if you try to evaluate code with a syntax error. For example, the below missing quote for the function parameter throws a syntax error

      ```javascript
      try {
        eval("greeting('welcome)"); // Missing ' will produce an error
      } catch (err) {
        console.log(err.name);
      }
      ```

---

## What are the different error names from error object

- id: sudheerj-js-230
- tags: javascript, what-are-the-different-error-names-from-
- level: junior

There are 7 different types of error names returned from error object,
 | Error Name | Description |
 |---- | ---------
 | `AggregateError` | An error indicating that multiple errors occurred |
 | `EvalError` | An error has occurred in the eval() function |
 | `RangeError` | An error has occurred with a number "out of range" |
 | `ReferenceError` | An error due to an illegal reference|
 | `SyntaxError` | An error due to a syntax error|
 | `TypeError` | An error due to a type error |
 | `URIError` | An error due to encodeURI() |

---

## What are the various statements in error handling

- id: sudheerj-js-231
- tags: javascript, what-are-the-various-statements-in-error
- level: junior

Below are the list of statements used in an error handling,

 1. **try:** This statement is used to test a block of code for errors
 2. **catch:** This statement is used to handle the error
 3. **throw:** This statement is used to create custom errors.
 4. **finally:** This statement is used to execute code after try and catch regardless of the result.

---

## What are the two types of loops in javascript

- id: sudheerj-js-232
- tags: javascript, what-are-the-two-types-of-loops-in-javas
- level: junior

1. **Entry Controlled loops:** In this kind of loop type, the test condition is tested before entering the loop body. For example, For Loop and While Loop comes under this category.
 2. **Exit Controlled Loops:** In this kind of loop type, the test condition is tested or evaluated at the end of the loop body. i.e, the loop body will execute at least once irrespective of test condition true or false. For example, do-while loop comes under this category.

---

## What is nodejs

- id: sudheerj-js-233
- tags: javascript, what-is-nodejs
- level: junior

Node.js is a server-side platform built on Chrome's JavaScript runtime for easily building fast and scalable network applications. It is an event-based, non-blocking, asynchronous I/O runtime that uses Google's V8 JavaScript engine and libuv library.

---

## What is the Intl object

- id: sudheerj-js-234
- tags: javascript, what-is-the-intl-object
- level: junior

The `Intl` object is the namespace for the ECMAScript Internationalization API, which provides language sensitive string comparison, number formatting, and date and time formatting. It provides access to several constructors and language sensitive functions.

---

## How do you perform language specific date and time formatting

- id: sudheerj-js-235
- tags: javascript, how-do-you-perform-language-specific-dat
- level: middle

You can use the `Intl.DateTimeFormat` object which is a constructor for objects that enable language-sensitive date and time formatting. Let's see this behavior with an example,

      ```javascript
      var date = new Date(Date.UTC(2019, 07, 07, 3, 0, 0));
      console.log(new Intl.DateTimeFormat("en-GB").format(date)); // 07/08/2019
      console.log(new Intl.DateTimeFormat("en-AU").format(date)); // 07/08/2019
      ```

---

## What is an Iterator

- id: sudheerj-js-236
- tags: javascript, what-is-an-iterator
- level: junior

An iterator is an object which defines a sequence and a return value upon its termination. It implements the Iterator protocol with a `next()` method which returns an object with two properties: `value` (the next value in the sequence) and `done` (which is true if the last value in the sequence has been consumed).

---

## How does synchronous iteration works

- id: sudheerj-js-237
- tags: javascript, how-does-synchronous-iteration-works
- level: middle

Synchronous iteration was introduced in ES6 and it works with below set of components,

 **Iterable:** It is an object which can be iterated over via a method whose key is Symbol.iterator.

 **Iterator:** It is an object returned by invoking `[Symbol.iterator]()` on an iterable. This iterator object wraps each iterated element in an object and returns it via `next()` method one by one.

 **IteratorResult:** It is an object returned by `next()` method. The object contains two properties; the `value` property contains an iterated element and the `done` property determines whether the element is the last element or not.

 Let's demonstrate synchronous iteration with an array as below

      ```javascript
      const iterable = ["one", "two", "three"];
      const iterator = iterable[Symbol.iterator]();
      console.log(iterator.next()); // { value: 'one', done: false }
      console.log(iterator.next()); // { value: 'two', done: false }
      console.log(iterator.next()); // { value: 'three', done: false }
      console.log(iterator.next()); // { value: 'undefined, done: true }
      ```

---

## What is the event loop

- id: sudheerj-js-238
- tags: javascript, what-is-the-event-loop
- level: senior

The event loop is a process that continuously monitors both the call stack and the event queue and checks whether or not the call stack is empty. If the call stack is empty and there are pending events in the event queue, the event loop dequeues the event from the event queue and pushes it to the call stack. The call stack executes the event, and any additional events generated during the execution are added to the end of the event queue.

 **Note:** The event loop allows Node.js to perform non-blocking I/O operations, even though JavaScript is single-threaded, by offloading operations to the system kernel whenever possible. Since most modern kernels are multi-threaded, they can handle multiple operations executing in the background.

---

## What is the call stack

- id: sudheerj-js-239
- tags: javascript, what-is-the-call-stack
- level: junior

Call Stack is a data structure for javascript interpreters to keep track of function calls(creates execution context) in the program. It has two major actions,

 1. Whenever you call a function for its execution, you are pushing it to the stack.
 2. Whenever the execution is completed, the function is popped out of the stack.

 Let's take an example and it's state representation in a diagram format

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

 The above code processed in a call stack as below,

 3. Add the `hungry()` function to the call stack list and execute the code.
 4. Add the `eatFruits()` function to the call stack list and execute the code.
 5. Delete the `eatFruits()` function from our call stack list.
 6. Delete the `hungry()` function from the call stack list since there are no items anymore.

 ![Screenshot](images/call-stack.png)

---

## What is the event queue

- id: sudheerj-js-240
- tags: javascript, what-is-the-event-queue
- level: junior

The event queue follows the queue data structure. It stores async callbacks to be added to the call stack. It is also known as the Callback Queue or Macrotask Queue.

 Whenever the call stack receives an async function, it is moved into the Web API. Based on the function, Web API executes it and awaits the result. Once it is finished, it moves the callback into the event queue (the callback of a promise is moved into the microtask queue).

 The event loop constantly checks whether or not the call stack is empty. Once the call stack is empty and there is a callback in the event queue, the event loop moves the callback into the call stack. But if there is a callback in the microtask queue as well, it is moved first. The microtask queue has a higher priority than the event queue.

---

## What is a decorator

- id: sudheerj-js-241
- tags: javascript, what-is-a-decorator
- level: junior

A decorator is an expression that evaluates to a function and that takes the target, name, and decorator descriptor as arguments. Also, it optionally returns a decorator descriptor to install on the target object. Let's define admin decorator for user class at design time,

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

## What are the properties of the Intl object

- id: sudheerj-js-242
- tags: javascript, what-are-the-properties-of-the-intl-obje
- level: junior

Below are the list of properties available on the `Intl` object,

 1. **Collator:** These are the objects that enable language-sensitive string comparison.
 2. **DateTimeFormat:** These are the objects that enable language-sensitive date and time formatting.
 3. **ListFormat:** These are the objects that enable language-sensitive list formatting.
 4. **NumberFormat:** Objects that enable language-sensitive number formatting.
 5. **PluralRules:** Objects that enable plural-sensitive formatting and language-specific rules for plurals.
 6. **RelativeTimeFormat:** Objects that enable language-sensitive relative time formatting.

---

## What is an Unary operator

- id: sudheerj-js-243
- tags: javascript, what-is-an-unary-operator
- level: junior

The unary(+) operator is used to convert a variable to a number.If the variable cannot be converted, it will still become a number but with the value NaN. Let's see this behavior in an action.

      ```javascript
      var x = "100";
      var y = +x;
      console.log(typeof x, typeof y); // string, number

      var a = "Hello";
      var b = +a;
      console.log(typeof a, typeof b, b); // string, number, NaN
      ```

---

## How do you sort elements in an array

- id: sudheerj-js-244
- tags: javascript, how-do-you-sort-elements-in-an-array
- level: middle

The `sort()` method is used to sort the elements of an array in place and returns the sorted array. The default sort order is ascending, based on the string Unicode order. The example usage would be as below,

      ```javascript
      var months = ["Aug", "Sep", "Jan", "June"];
      months.sort();
      console.log(months); //  ["Aug", "Jan", "June", "Sep"]
      ```

 **Beware:** `sort()` is changing the original array.

---

## What is the purpose of compareFunction while sorting arrays

- id: sudheerj-js-245
- tags: javascript, what-is-the-purpose-of-comparefunction-w
- level: junior

The compareFunction is used to define the sort order. If omitted, the array elements are converted to strings, then sorted according to each character's Unicode code point value.

 Let's take an example to see the usage of compareFunction,

      ```javascript
      let numbers = [1, 2, 5, 3, 4];
      numbers.sort((a, b) => b - a);
      console.log(numbers); // [5, 4, 3, 2, 1]
      ```

---

## How do you reverse an array

- id: sudheerj-js-246
- tags: javascript, how-do-you-reverse-an-array
- level: middle

You can use the `reverse()` method to reverse the elements in an array. This method is useful to sort an array in descending order. Let's see the usage of `reverse()` method in an example,

      ```javascript
      let numbers = [1, 2, 5, 3, 4];
      numbers.sort((a, b) => b - a);
      numbers.reverse();
      console.log(numbers); // [1, 2, 3, 4 ,5]
      ```

---

## How do you find the min and max values in an array

- id: sudheerj-js-247
- tags: javascript, how-do-you-find-the-min-and-max-values-i
- level: middle

You can use `Math.min` and `Math.max` methods on array variables to find the minimum and maximum elements within an array. Let's create two functions to find the min and max value with in an array,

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

## How do you find the min and max values without Math functions

- id: sudheerj-js-248
- tags: javascript, how-do-you-find-the-min-and-max-values-w
- level: middle

You can write functions which loop through an array comparing each value with the lowest value or highest value to find the min and max values. Let's create those functions to find min and max values,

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

## What is an empty statement and purpose of it

- id: sudheerj-js-249
- tags: javascript, what-is-an-empty-statement-and-purpose-o
- level: junior

The empty statement is a semicolon (;) indicating that no statement will be executed, even if JavaScript syntax requires one. Since there is no action with an empty statement you might think that it's usage is quite less, but the empty statement is occasionally useful when you want to create a loop that has an empty body. For example, you can initialize an array with zero values as below,

      ```javascript
      // Initialize an array a
      for (let i = 0; i < a.length; a[i++] = 0);
      ```

---

## How do you get the metadata of a module

- id: sudheerj-js-250
- tags: javascript, how-do-you-get-the-metadata-of-a-module
- level: middle

You can use the `import.meta` object which is a meta-property exposing context-specific meta data to a JavaScript module. It contains information about the current module, such as the module's URL. In browsers, you might get different meta data than NodeJS.

      ```javascript
      <script type="module" src="welcome-module.js"></script>;
      console.log(import.meta); // { url: "file:///home/user/welcome-module.js" }
      ```

---

## What is the comma operator

- id: sudheerj-js-251
- tags: javascript, what-is-the-comma-operator
- level: junior

The comma operator is used to evaluate each of its operands from left to right and returns the value of the last operand. This is totally different from comma usage within arrays, objects, and function arguments and parameters. For example, the usage for numeric expressions would be as below,

      ```javascript
      var x = 1;
      x = (x++, x);

      console.log(x); // 2
      ```

---

## What is the advantage of the comma operator

- id: sudheerj-js-252
- tags: javascript, what-is-the-advantage-of-the-comma-opera
- level: junior

It is normally used to include multiple expressions in a location that requires a single expression. One of the common usages of this comma operator is to supply multiple parameters in a `for` loop. For example, the below for loop uses multiple expressions in a single location using comma operator,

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

## What is typescript

- id: sudheerj-js-253
- tags: javascript, what-is-typescript
- level: junior

TypeScript is a typed superset of JavaScript created by Microsoft that adds optional types, classes
 and many other features, and compiles to plain JavaScript. Angular is built entirely in TypeScript and it is used as the primary language there. You can install it globally as

      ```bash
      npm install -g typescript
      ```

 Let's see a simple example of TypeScript usage,

      ```typescript
      function greeting(name: string): string {
        return "Hello, " + name;
      }

      let user = "Sudheer";

      console.log(greeting(user));
      ```

 The greeting method allows only string type as argument.

---

## What are the differences between javascript and typescript

- id: sudheerj-js-254
- tags: javascript, what-are-the-differences-between-javascr
- level: junior

Below are the list of differences between javascript and typescript,

 | feature | typescript | javascript |
 | ------------------- | ------------------------------------- | ----------------------------------------------- |
 | Language paradigm | Object oriented programming language | Multi-paradigm language |
 | Typing support | Supports static typing | Dynamic typing |
 | Modules | Supported | Not supported |
 | Interface | It has interfaces concept | Doesn't support interfaces |
 | Optional parameters | Functions support optional parameters | No support of optional parameters for functions |

---

## What are the advantages of typescript over javascript

- id: sudheerj-js-255
- tags: javascript, what-are-the-advantages-of-typescript-ov
- level: junior

Below are some of the advantages of typescript over javascript,

 1. TypeScript is able to find compile time errors at the development time only and it makes sures less runtime errors. Whereas javascript is an interpreted language.
 2. TypeScript is strongly-typed or supports static typing which allows for checking type correctness at compile time. This is not available in javascript.
 3. TypeScript compiler can compile the .ts files into ES3,ES4 and ES5 unlike ES6 features of javascript which may not be supported in some browsers.

---

## What is an object initializer

- id: sudheerj-js-256
- tags: javascript, what-is-an-object-initializer
- level: junior

An object initializer is an expression that describes the initialization of an Object. The syntax for this expression is represented as a comma-delimited list of zero or more pairs of property names and associated values of an object, enclosed in curly braces ({}). This is also known as literal notation. It is one of the ways to create an object.

      ```javascript
      var initObject = { a: "John", b: 50, c: {} };

      console.log(initObject.a); // John
      ```

---

## What is a constructor method

- id: sudheerj-js-257
- tags: javascript, what-is-a-constructor-method
- level: junior

The constructor method is a special method for creating and initializing an object created within a class. If you do not specify a constructor method, a default constructor is used. The example usage of constructor would be as below,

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

## What happens if you write constructor more than once in a class

- id: sudheerj-js-258
- tags: javascript, what-happens-if-you-write-constructor-mo
- level: middle

The "constructor" in a class is a special method and it should be defined only once in a class. i.e, If you write a constructor method more than once in a class it will throw a `SyntaxError` error.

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

 This constructor is called by using the special function call `new` (see example above).

---

## How do you call the constructor of a parent class

- id: sudheerj-js-259
- tags: javascript, how-do-you-call-the-constructor-of-a-par
- level: middle

You can use the `super` keyword to call the constructor of a parent class. Remember that `super()` must be called before using `this` reference. Otherwise it will cause a reference error. Let's the usage of it,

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

## How do you get the prototype of an object

- id: sudheerj-js-260
- tags: javascript, how-do-you-get-the-prototype-of-an-objec
- level: middle

You can use the `Object.getPrototypeOf(obj)` method to return the prototype of the specified object. i.e. The value of the internal `prototype` property. If there are no inherited properties then `null` value is returned.

      ```javascript
      const newPrototype = {};
      const newObject = Object.create(newPrototype);

      console.log(Object.getPrototypeOf(newObject) === newPrototype); // true
      ```

---

## What happens If I pass string type for getPrototype method

- id: sudheerj-js-261
- tags: javascript, what-happens-if-i-pass-string-type-for-g
- level: middle

In ES5, it will throw a TypeError exception if the obj parameter isn't an object. Whereas in ES2015, the parameter will be coerced to an `Object`.

      ```javascript
      // ES5
      Object.getPrototypeOf("James"); // TypeError: "James" is not an object
      // ES2015
      Object.getPrototypeOf("James"); // String.prototype
      ```

---

## How do you set the prototype of one object to another

- id: sudheerj-js-262
- tags: javascript, how-do-you-set-the-prototype-of-one-obje
- level: middle

You can use the `Object.setPrototypeOf()` method that sets the prototype (i.e., the internal `Prototype` property) of a specified object to another object or null. For example, if you want to set prototype of a square object to rectangle object would be as follows,

      ```javascript
      Object.setPrototypeOf(Square.prototype, Rectangle.prototype);
      Object.setPrototypeOf({}, null);
      ```

---

## How do you check whether an object can be extended or not

- id: sudheerj-js-263
- tags: javascript, how-do-you-check-whether-an-object-can-b
- level: middle

The `Object.isExtensible()` method is used to determine if an object is extendable or not. i.e, Whether it can have new properties added to it or not.

      ```javascript
      const newObject = {};
      console.log(Object.isExtensible(newObject)); //true
      ```

 **Note:** By default, all the objects are extendable. i.e, The new properties can be added or modified.

---

## How do you prevent an object from being extend

- id: sudheerj-js-264
- tags: javascript, how-do-you-prevent-an-object-from-being-
- level: middle

The `Object.preventExtensions()` method is used to prevent new properties from ever being added to an object. In other words, it prevents future extensions to the object. Let's see the usage of this property,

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

## What are the different ways to make an object non-extensible

- id: sudheerj-js-265
- tags: javascript, what-are-the-different-ways-to-make-an-o
- level: junior

You can mark an object non-extensible in 3 ways,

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

## How do you define multiple properties on an object

- id: sudheerj-js-266
- tags: javascript, how-do-you-define-multiple-properties-on
- level: middle

The `Object.defineProperties()` method is used to define new or modify existing properties directly on an object and returning the object. Let's define multiple properties on an empty object,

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

## What is the MEAN stack

- id: sudheerj-js-267
- tags: javascript, what-is-the-mean-stack
- level: junior

The MEAN (MongoDB, Express, AngularJS, and Node.js) stack is the most popular open-source JavaScript software tech stack available for building dynamic web apps where you can write both the server-side and client-side halves of the web project entirely in JavaScript.

---

## What is obfuscation in javascript

- id: sudheerj-js-268
- tags: javascript, what-is-obfuscation-in-javascript
- level: junior

Obfuscation is the deliberate act of creating obfuscated javascript code(i.e, source or machine code) that is difficult for humans to understand. It is something similar to encryption, but a machine can understand the code and execute it.
 Let's see the below function before Obfuscation,

      ```javascript
      function greeting() {
        console.log("Hello, welcome to JS world");
      }
      ```

 And after the code Obfuscation, it would be appeared as below,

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

## Why do you need Obfuscation

- id: sudheerj-js-269
- tags: javascript, why-do-you-need-obfuscation
- level: junior

Below are the few reasons for Obfuscation,

 1. The Code size will be reduced. So data transfers between server and client will be fast.
 2. It hides the business logic from outside world and protects the code from others
 3. Reverse engineering is highly difficult
 4. The download time will be reduced

---

## What is Minification

- id: sudheerj-js-270
- tags: javascript, what-is-minification
- level: junior

Minification is the process of removing all unnecessary characters(empty spaces are removed) and variables will be renamed without changing it's functionality. It is also a type of obfuscation .

---

## What are the advantages of minification

- id: sudheerj-js-271
- tags: javascript, what-are-the-advantages-of-minification
- level: junior

Normally it is recommended to use minification for heavy traffic and intensive requirements of resources. It reduces file sizes with below benefits,

 1. Decreases loading times of a web page
 2. Saves bandwidth usages

---

## What are the differences between obfuscation and Encryption

- id: sudheerj-js-272
- tags: javascript, what-are-the-differences-between-obfusca
- level: junior

Below are the main differences between obfuscation and encryption,

 | Feature | Obfuscation | Encryption |
 | ------------------ | ----------------------------------------------- | ----------------------------------------------------------------------- |
 | Definition | Changing the form of any data in any other form | Changing the form of information to an unreadable format by using a key |
 | A key to decode | It can be decoded without any key | It is required |
 | Target data format | It will be converted to a complex form | Converted into an unreadable format |

---

## What are the common tools used for minification

- id: sudheerj-js-273
- tags: javascript, what-are-the-common-tools-used-for-minif
- level: junior

There are many online/offline tools to minify the javascript files,

 1. Google's Closure Compiler
 2. UglifyJS2
 3. jsmin
 4. javascript-minifier.com/
 5. prettydiff.com

---

## How do you perform form validation using javascript

- id: sudheerj-js-274
- tags: javascript, how-do-you-perform-form-validation-using
- level: middle

JavaScript can be used to perform HTML form validation. For example, if the form field is empty, the function needs to notify, and return false, to prevent the form being submitted.
 Let's perform user login in an html form,

      ```html
      <form name="myForm" onsubmit="return validateForm()" method="post">
        User name:
        <input type="text" name="uname" />
        <input type="submit" value="Submit" />
      </form>
      ```

 And the validation on user login is below,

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

## How do you perform form validation without javascript

- id: sudheerj-js-275
- tags: javascript, how-do-you-perform-form-validation-witho
- level: middle

You can perform HTML form validation automatically without using javascript. The validation enabled by applying the `required` attribute to prevent form submission when the input is empty.

      ```html
      <form method="post">
        <input type="text" name="uname" required />
        <input type="submit" value="Submit" />
      </form>
      ```

 **Note:** Automatic form validation does not work in Internet Explorer 9 or earlier.

---

## What are the DOM methods available for constraint validation

- id: sudheerj-js-276
- tags: javascript, what-are-the-dom-methods-available-for-c
- level: junior

The below DOM methods are available for constraint validation on an invalid input,

 1. `checkValidity()`: It returns true if an input element contains valid data.
 2. `setCustomValidity()`: It is used to set the `validationMessage` property of an input element.
 Let's take an user login form with DOM validations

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

## What are the available constraint validation DOM properties

- id: sudheerj-js-277
- tags: javascript, what-are-the-available-constraint-valida
- level: junior

Below are the list of some of the constraint validation DOM properties available,

 1. `validity`: It provides a list of boolean properties related to the validity of an input element.
 2. `validationMessage`: It displays the message when the validity is false.
 3. `willValidate`: It indicates if an input element will be validated or not.

---

## What are the validity properties

- id: sudheerj-js-278
- tags: javascript, what-are-the-validity-properties
- level: junior

The validity property of an input element provides a set of properties related to the validity of data.

 1. `customError`: It returns true, if a custom validity message is set.
 2. `patternMismatch`: It returns true, if an element's value does not match its pattern attribute.
 3. `rangeOverflow`: It returns true, if an element's value is greater than its max attribute.
 4. `rangeUnderflow`: It returns true, if an element's value is less than its min attribute.
 5. `stepMismatch`: It returns true, if an element's value is invalid according to step attribute.
 6. `tooLong`: It returns true, if an element's value exceeds its maxLength attribute.
 7. `typeMismatch`: It returns true, if an element's value is invalid according to type attribute.
 8. `valueMissing`: It returns true, if an element with a required attribute has no value.
 9. `valid`: It returns true, if an element's value is valid.

---

## Give an example usage of the rangeOverflow property

- id: sudheerj-js-279
- tags: javascript, give-an-example-usage-of-the-rangeoverfl
- level: middle

If an element's value is greater than its max attribute then the `rangeOverflow` property is true. For example, the below form submission throws an error if the value is more than 100,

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

## Are enums available in javascript

- id: sudheerj-js-280
- tags: javascript, are-enums-available-in-javascript
- level: middle

No, javascript does not natively support enums. But there are different kinds of solutions to simulate them even though they may not provide exact equivalents. For example, you can use freeze or seal on object,

      ```javascript
      var DaysEnum = Object.freeze({"monday":1, "tuesday":2, "wednesday":3, ...})
      ```

---

## What is an enum

- id: sudheerj-js-281
- tags: javascript, what-is-an-enum
- level: junior

An enum is a type restricting variables to one value from a predefined set of constants. JavaScript has no enums but typescript provides built-in enum support.

      ```javascript
      enum Color {
       RED, GREEN, BLUE
      }
      ```

---

## How do you list all properties of an object

- id: sudheerj-js-282
- tags: javascript, how-do-you-list-all-properties-of-an-obj
- level: middle

You can use the `Object.getOwnPropertyNames()` method which returns an array of all properties found directly in a given object. Let's see the usage of this in an example below:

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

## How do you get property descriptors of an object

- id: sudheerj-js-283
- tags: javascript, how-do-you-get-property-descriptors-of-a
- level: middle

You can use the `Object.getOwnPropertyDescriptors()` method which returns all own property descriptors of a given object. The example usage of this method is below,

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

## What are the attributes provided by a property descriptor

- id: sudheerj-js-284
- tags: javascript, what-are-the-attributes-provided-by-a-pr
- level: junior

A property descriptor is a record which has the following attributes

 1. `value`: The value associated with the property
 2. `writable`: Determines whether the value associated with the property can be changed or not
 3. `configurable`: Returns true if the type of this property descriptor can be changed and if the property can be deleted from the corresponding object.
 4. `enumerable`: Determines whether the property appears during enumeration of the properties on the corresponding object or not.
 5. `set`: A function which serves as a setter for the property
 6. `get`: A function which serves as a getter for the property

---

## How do you extend classes

- id: sudheerj-js-285
- tags: javascript, how-do-you-extend-classes
- level: middle

The `extends` keyword is used in class declarations/expressions to create a class which is a child of another class. It can be used to subclass custom classes as well as built-in objects. The syntax would be as below,

      ```javascript
      class ChildClass extends ParentClass { ... }
      ```

 Let's take an example of Square subclass from Polygon parent class,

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

## How do I modify the url without reloading the page

- id: sudheerj-js-286
- tags: javascript, how-do-i-modify-the-url-without-reloadin
- level: middle

The `window.location.href` property will be helpful to modify the url but it reloads the page. HTML5 introduced the `history.pushState()` and `history.replaceState()` methods, which allow you to add and modify history entries, respectively. For example, you can use pushState as below,

      ```javascript
      window.history.pushState("page2", "Title", "/page2.html");
      ```

 This mechanism is used by routing libraries of frameworks like React and Angular in order to simulate the behaviour of a multi-page-website, even though they are only SPA (Single Page Applications).

---

## How do you check whether or not an array includes a particular value

- id: sudheerj-js-287
- tags: javascript, how-do-you-check-whether-or-not-an-array
- level: middle

The `Array#includes()` method is used to determine whether an array includes a particular value among its entries by returning either true or false. Let's see an example to find an element(numeric and string) within an array.

      ```javascript
      var numericArray = [1, 2, 3, 4];
      console.log(numericArray.includes(3)); // true

      var stringArray = ["green", "yellow", "blue"];
      console.log(stringArray.includes("blue")); //true
      ```

---

## How do you compare scalar arrays

- id: sudheerj-js-288
- tags: javascript, how-do-you-compare-scalar-arrays
- level: middle

You can use length and every method of arrays to compare two scalars (compared directly using `===`) arrays. The combination of these expressions can give the expected result,

      ```javascript
      const arrayFirst = [1, 2, 3, 4, 5];
      const arraySecond = [1, 2, 3, 4, 5];
      console.log(
        arrayFirst.length === arraySecond.length &&
          arrayFirst.every((value, index) => value === arraySecond[index])
      ); // true
      ```

 If you would like to compare arrays irrespective of order then you should sort them before,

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

## How to get the value from get parameters

- id: sudheerj-js-289
- tags: javascript, how-to-get-the-value-from-get-parameters
- level: middle

The `new URL()` object accepts the url string and `searchParams` property of this object can be used to access the get parameters.

      ```javascript
      let urlString = "http://www.some-domain.com/about.html?x=1&y=2&z=3"; //window.location.href
      let url = new URL(urlString);
      let parameterZ = url.searchParams.get("z");
      console.log(parameterZ); // 3
      ```

---

## How do you print numbers with commas as thousand separators

- id: sudheerj-js-290
- tags: javascript, how-do-you-print-numbers-with-commas-as-
- level: middle

You can use the `Number.prototype.toLocaleString()` method which returns a string with a language-sensitive representation such as thousand separator, currency etc. of this number.

      ```javascript
      function convertToThousandFormat(x) {
        return x.toLocaleString(); // 12,345.679
      }

      console.log(convertToThousandFormat(12345.6789));
      ```

---

## What is the difference between java and javascript

- id: sudheerj-js-291
- tags: javascript, what-is-the-difference-between-java-and-
- level: junior

Both are totally unrelated programming languages and no relation between them. Java is statically typed, compiled, runs on its own VM. Whereas JavaScript is dynamically typed, interpreted, and runs in a browser and nodejs environments. Let's see the major differences in a tabular format,
 | Feature | Java | JavaScript |
 |---- | ---- | -----
 | Typed | It's a strongly typed language | It's a dynamic typed language |
 | Paradigm | Object oriented programming | Prototype based programming |
 | Scoping | Block scoped | Function-scoped, block scoped since ES6 |
 | Concurrency | Thread based | event based |

---

## Does JavaScript support namespaces

- id: sudheerj-js-292
- tags: javascript, does-javascript-support-namespaces
- level: middle

JavaScript doesn’t support namespaces by default. So if you create any element (function, method, object, variable) then it becomes global and pollutes the global namespace. Let's take an example of defining two functions without any namespace,

      ```javascript
      function func1() {
        console.log("This is a first definition");
      }
      function func1() {
        console.log("This is a second definition");
      }
      func1(); // This is a second definition
      ```

 It always calls the second function definition. In this case, namespaces will solve the name collision problem.

---

## How do you declare a namespace

- id: sudheerj-js-293
- tags: javascript, how-do-you-declare-a-namespace
- level: middle

Even though JavaScript lacks namespaces, we can use Objects, an IIFE (Immediately Invoked Function Expression) or `let`/`const` to create namespaces.

 1. **Using Object Literal Notation:** Let's wrap variables and functions inside an Object literal which acts as a namespace. After that you can access them using object notation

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

 2. **Using IIFE (Immediately invoked function expression):** The outer pair of parentheses of IIFE creates a local scope for all the code inside of it and makes the anonymous function a function expression. Due to that, you can create the same function in two different function expressions to act as a namespace.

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

 3. **Using a block and a let/const declaration:** In ECMAScript 6, you can simply use a block and a let declaration to restrict the scope of a variable to a block.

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

## How do you invoke javascript code in an iframe from the parent page

- id: sudheerj-js-294
- tags: javascript, how-do-you-invoke-javascript-code-in-an-
- level: middle

Initially iFrame needs to be accessed using either `document.getElementBy` or `window.frames`. After that `contentWindow` property of iFrame gives the access for targetFunction

      ```javascript
      document.getElementById("targetFrame").contentWindow.targetFunction();
      window.frames[0].frameElement.contentWindow.targetFunction(); // Accessing iframe this way may not work in latest versions chrome and firefox
      ```

---

## How do you get the timezone offset of a date object

- id: sudheerj-js-295
- tags: javascript, how-do-you-get-the-timezone-offset-of-a-
- level: middle

You can use the `getTimezoneOffset` method of the date object. This method returns the time zone difference, in minutes, from current locale (host system settings) to UTC

      ```javascript
      var offset = new Date().getTimezoneOffset();
      console.log(offset); // -480
      ```

---

## How do you load CSS and JS files dynamically

- id: sudheerj-js-296
- tags: javascript, how-do-you-load-css-and-js-files-dynamic
- level: middle

You can create both link and script elements in the DOM and append them as child to head tag. Let's create a function to add script and style resources as below,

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

## What are the different methods to find HTML elements in DOM

- id: sudheerj-js-297
- tags: javascript, what-are-the-different-methods-to-find-h
- level: junior

If you want to access any element in an HTML page, you need to start with accessing the document object. Later you can use any of the below methods to find the HTML element,

 1. `document.getElementById(id)`: It finds an element by Id
 2. `document.getElementsByTagName(name)`: It finds an element by tag name (returns an node list)
 3. `document.getElementsByClassName(name)`: It finds an element by class name (returns an node list)
 4. `document.querySelector(cssSelector)`: It finds an element by css selector
 5. `document.querySelectorAll(cssSelector)`: It finds all elements by css selector (returns a node list)

---

## What is jQuery

- id: sudheerj-js-298
- tags: javascript, what-is-jquery
- level: junior

jQuery is a popular cross-browser JavaScript library that provides Document Object Model (DOM) traversal, event handling, animations and AJAX interactions by minimizing the discrepancies across browsers. It is widely famous with its philosophy of “Write less, do more”. For example, you can display welcome message on the page load using jQuery as below,

      ```javascript
      $(document).ready(function () {
        // It selects the document and apply the function on page load
        alert("Welcome to jQuery world");
      });
      ```

 **Note:** You can download it from jquery's official site or install it from CDNs, like google.

---

## What is V8 JavaScript engine

- id: sudheerj-js-299
- tags: javascript, what-is-v8-javascript-engine
- level: junior

V8 is an open source high-performance JavaScript engine used by the Google Chrome browser, written in C++. It is also being used in the node.js project. It implements ECMAScript and WebAssembly, and runs on Windows 7 or later, macOS 10.12+, and Linux systems that use x64, IA-32, ARM, or MIPS processors.
 **Note:** It can run standalone, or can be embedded into any C++ application.

---

## Why do we call javascript as dynamic language

- id: sudheerj-js-300
- tags: javascript, why-do-we-call-javascript-as-dynamic-lan
- level: middle

JavaScript is a loosely typed or a dynamic language because variables in JavaScript are not directly associated with any particular value type, and any variable can be assigned/reassigned with values of all types.

      ```javascript
      let age = 50; // age is a number now
      age = "old"; // age is a string now
      age = true; // age is a boolean
      ```

---

## What is a void operator

- id: sudheerj-js-301
- tags: javascript, what-is-a-void-operator
- level: junior

The `void` operator evaluates the given expression and then returns `undefined` (i.e, without returning value). The syntax would be as below,

      ```javascript
      void expression;
      void expression;
      ```

 Let's display a message without any redirection or reload

      ```javascript
      <a href="javascript:void(alert('Welcome to JS world'))">
        Click here to see a message
      </a>
      ```

 **Note:** This operator is often used to obtain the undefined primitive value, using `void(0)`. Also it can be used to call asynchronous functions without waiting for the result.

---

## How to set the cursor to wait

- id: sudheerj-js-302
- tags: javascript, how-to-set-the-cursor-to-wait
- level: middle

The cursor can be set to wait in JavaScript by using the property `cursor`. Let's perform this behavior on page load using the below function.

      ```javascript
      function myFunction() {
        window.document.body.style.cursor = "wait";
      }
      ```

 and this function invoked on page load

      ```html
      <body onload="myFunction()"></body>
      ```

---

## How do you create an infinite loop

- id: sudheerj-js-303
- tags: javascript, how-do-you-create-an-infinite-loop
- level: middle

You can create infinite loops using for and while loops without using any expressions. The for loop construct or syntax is better approach in terms of ESLint and code optimizer tools,

      ```javascript
      for (;;) {}
      while (true) {}
      ```

---

## Why do you need to avoid with statement

- id: sudheerj-js-304
- tags: javascript, why-do-you-need-to-avoid-with-statement
- level: junior

JavaScript's with statement was intended to provide a shorthand for writing recurring accesses to objects. So it can help reduce file size by reducing the need to repeat a lengthy object reference without performance penalty. Let's take an example where it is used to avoid redundancy when accessing an object several times.

      ```javascript
      a.b.c.greeting = "welcome";
      a.b.c.age = 32;
      ```

 Using `with` it turns this into:

      ```javascript
      with (a.b.c) {
        greeting = "welcome";
        age = 32;
      }
      ```

 But this `with` statement creates performance problems since one cannot predict whether an argument will refer to a real variable or to a property inside the with argument.

---

## What is the output of the following for loops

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

 The output of the above for loops is 4 4 4 4 and 0 1 2 3

 **Explanation:** Due to the event queue/loop of javascript, the `setTimeout` callback function is called after the loop has been executed. Since the variable i is declared with the `var` keyword it became a global variable and the value was equal to 4 using iteration when the time `setTimeout` function is invoked. Hence, the output of the second loop is `4 4 4 4`.

 Whereas in the second loop, the variable i is declared as the `let` keyword it becomes a block scoped variable and it holds a new value(0, 1 ,2 3) for each iteration. Hence, the output of the first loop is `0 1 2 3`.

---

## List down some of the features of ES6

- id: sudheerj-js-306
- tags: javascript, list-down-some-of-the-features-of-es6
- level: middle

Below are the list of some new features of ES6,

 1. Support for constants or immutable variables
 2. Block-scope support for variables, constants and functions
 3. Arrow functions
 4. Default parameters
 5. Rest and Spread Parameters
 6. Template Literals
 7. Multi-line Strings
 8. Destructuring Assignment
 9. Enhanced Object Literals
 10. Promises
 11. Classes
 12. Modules

---

## What is ES6

- id: sudheerj-js-307
- tags: javascript, what-is-es6
- level: junior

ES6 is the sixth edition of the javascript language and it was released in June 2015. It was initially known as ECMAScript 6 (ES6) and later renamed to ECMAScript 2015. Almost all the modern browsers support ES6 but for the old browsers there are many transpilers, like Babel.js etc.

---

## Can I redeclare let and const variables

- id: sudheerj-js-308
- tags: javascript, can-i-redeclare-let-and-const-variables
- level: middle

No, you cannot redeclare let and const variables. If you do, it throws below error

      ```bash
      Uncaught SyntaxError: Identifier 'someVariable' has already been declared
      ```

 **Explanation:** The variable declaration with `var` keyword refers to a function scope and the variable is treated as if it were declared at the top of the enclosing scope due to hoisting feature. So all the multiple declarations contributing to the same hoisted variable without any error. Let's take an example of re-declaring variables in the same scope for both var and let/const variables.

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

 The block-scoped multi-declaration throws syntax error,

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

## Does the `const` variable make the value immutable

- id: sudheerj-js-309
- tags: javascript, does-the-const-variable-make-the-value-i
- level: middle

No, the `const` variable doesn't make the value immutable. But it disallows subsequent assignments(i.e, You can declare with assignment but can't assign another value later)

      ```javascript
      const userList = [];
      userList.push("John"); // Can mutate even though it can't re-assign
      console.log(userList); // ['John']
      ```

---

## What are default parameters

- id: sudheerj-js-310
- tags: javascript, what-are-default-parameters
- level: junior

In ES5, we need to depend on logical OR operators to handle default values of function parameters. Whereas in ES6, Default function parameters feature allows parameters to be initialized with default values if no value or undefined is passed. Let's compare the behavior with an examples,

      ```javascript
      //ES5
      var calculateArea = function (height, width) {
        height = height || 50;
        width = width || 60;

        return width * height;
      };
      console.log(calculateArea()); //300
      ```

 The default parameters makes the initialization more simpler,

      ```javascript
      //ES6
      var calculateArea = function (height = 50, width = 60) {
        return width * height;
      };

      console.log(calculateArea()); //300
      ```

---

## What are template literals

- id: sudheerj-js-311
- tags: javascript, what-are-template-literals
- level: junior

Template literals or template strings are string literals allowing embedded expressions. These are enclosed by the back-tick (`) character instead of double or single quotes.
 In ES6, this feature enables using dynamic expressions as below,

      ```javascript
      var greeting = `Welcome to JS World, Mr. ${firstName} ${lastName}.`;
      ```

 In ES5, you need break string like below,

      ```javascript
      var greeting = 'Welcome to JS World, Mr. ' + firstName + ' ' + lastName.`
      ```

 **Note:** You can use multi-line strings and string interpolation features with template literals.

---

## How do you write multi-line strings in template literals

- id: sudheerj-js-312
- tags: javascript, how-do-you-write-multi-line-strings-in-t
- level: middle

In ES5, you would have to use newline escape characters('\\n') and concatenation symbols(+) in order to get multi-line strings.

      ```javascript
      console.log("This is string sentence 1\n" + "This is string sentence 2");
      ```

 Whereas in ES6, You don't need to mention any newline sequence character,

      ```javascript
      console.log(`This is string sentence
      'This is string sentence 2`);
      ```

---

## What are nesting templates

- id: sudheerj-js-313
- tags: javascript, what-are-nesting-templates
- level: junior

The nesting template is a feature supported within template literals syntax to allow inner backticks inside a placeholder ${ } within the template. For example, the below nesting template is used to display the icons based on user permissions whereas outer template checks for platform type,

      ```javascript
      const iconStyles = `icon ${
        isMobilePlatform()
          ? ""
          : `icon-${user.isAuthorized ? "submit" : "disabled"}`
      }`;
      ```

 You can write the above use case without nesting template features as well. However, the nesting template feature is more compact and readable.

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

## What are tagged templates

- id: sudheerj-js-314
- tags: javascript, what-are-tagged-templates
- level: senior

Tagged templates are the advanced form of templates in which tags allow you to parse template literals with a function. The tag function accepts the first parameter as an array of strings and remaining parameters as expressions. This function can also return manipulated strings based on parameters. Let's see the usage of this tagged template behavior of an IT professional skill set in an organization,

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

## What are raw strings

- id: sudheerj-js-315
- tags: javascript, what-are-raw-strings
- level: junior

ES6 provides a raw strings feature using the `String.raw()` method which is used to get the raw string form of template strings. This feature allows you to access the raw strings as they were entered, without processing escape sequences. For example, the usage would be as below,

      ```javascript
      var calculationString = String.raw`The sum of numbers is \n${
        1 + 2 + 3 + 4
      }!`;
      console.log(calculationString); // The sum of numbers is \n10!
      ```

 If you don't use raw strings, the newline character sequence will be processed by displaying the output in multiple lines

      ```javascript
      var calculationString = `The sum of numbers is \n${1 + 2 + 3 + 4}!`;
      console.log(calculationString);
      // The sum of numbers is
      // 10!
      ```

 Also, the raw property is available on the first argument to the tag function

      ```javascript
      function tag(strings) {
        console.log(strings.raw[0]);
      }
      ```

---

## What is destructuring assignment

- id: sudheerj-js-316
- tags: javascript, what-is-destructuring-assignment
- level: junior

The destructuring assignment is a JavaScript expression that makes it possible to unpack values from arrays or properties from objects into distinct variables.
 Let's get the month values from an array using destructuring assignment

      ```javascript
      var [one, two, three] = ["JAN", "FEB", "MARCH"];

      console.log(one); // "JAN"
      console.log(two); // "FEB"
      console.log(three); // "MARCH"
      ```

 and you can get user properties of an object using destructuring assignment,

      ```javascript
      var { name, age } = { name: "John", age: 32 };

      console.log(name); // John
      console.log(age); // 32
      ```

---

## What are default values in destructuring assignment

- id: sudheerj-js-317
- tags: javascript, what-are-default-values-in-destructuring
- level: junior

A variable can be assigned a default value when the value unpacked from the array or object is undefined during destructuring assignment. It helps to avoid setting default values separately for each assignment. Let's take an example for both arrays and object use cases,

 **Arrays destructuring:**

      ```javascript
      var x, y, z;

      [x = 2, y = 4, z = 6] = [10];
      console.log(x); // 10
      console.log(y); // 4
      console.log(z); // 6
      ```

 **Objects destructuring:**

      ```javascript
      var { x = 2, y = 4, z = 6 } = { x: 10 };

      console.log(x); // 10
      console.log(y); // 4
      console.log(z); // 6
      ```

---

## How do you swap variables in destructuring assignment

- id: sudheerj-js-318
- tags: javascript, how-do-you-swap-variables-in-destructuri
- level: middle

If you don't use destructuring assignment, swapping two values requires a temporary variable. Whereas using a destructuring feature, two variable values can be swapped in one destructuring expression. Let's swap two number variables in array destructuring assignment,

      ```javascript
      var x = 10,
        y = 20;

      [x, y] = [y, x];
      console.log(x); // 20
      console.log(y); // 10
      ```

---

## What are enhanced object literals

- id: sudheerj-js-319
- tags: javascript, what-are-enhanced-object-literals
- level: junior

Object literals make it easy to quickly create objects with properties inside the curly braces. For example, it provides shorter syntax for common object property definition as below.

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

## What are dynamic imports

- id: sudheerj-js-320
- tags: javascript, what-are-dynamic-imports
- level: junior

The dynamic imports using `import()` function syntax allows us to load modules on demand by using promises or the async/await syntax. Currently this feature is in [stage4 proposal](https://github.com/tc39/proposal-dynamic-import). The main advantage of dynamic imports is reduction of our bundle's sizes, the size/payload response of our requests and overall improvements in the user experience.
 The syntax of dynamic imports would be as below,

      ```javascript
      import("./Module").then((Module) => Module.method());
      ```

---

## What are the use cases for dynamic imports

- id: sudheerj-js-321
- tags: javascript, what-are-the-use-cases-for-dynamic-impor
- level: junior

Below are some of the use cases of using dynamic imports over static imports,

 1. Import a module on-demand or conditionally. For example, if you want to load a polyfill on legacy browser

         ```javascript
         if (isLegacyBrowser()) {
             import(···)
             .then(···);
         }
         ```

 2. Compute the module specifier at runtime. For example, you can use it for internationalization.

         ```javascript
         import(`messages_${getLocale()}.js`).then(···);
         ```

 3. Import a module from within a regular script instead a module.

---

## What are typed arrays

- id: sudheerj-js-322
- tags: javascript, what-are-typed-arrays
- level: junior

Typed arrays are array-like objects from ECMAScript 6 API for handling binary data. JavaScript provides 12 Typed array types,

 1. Int8Array: An array of 8-bit signed integers
 2. Uint8Array: An array of 8-bit unsigned integers
 3. Uint8ClampedArray: An array of 8-bit unsigned integers clamped to 0-255
 4. Int16Array: An array of 16-bit signed integers
 5. Uint16Array: An array of 16-bit unsigned integers
 6. Int32Array: An array of 32-bit signed integers
 7. Uint32Array: An array of 32-bit unsigned integers
 8. BigInt64Array: An array of 64-bit signed BigInts
 9. BigUint64Array: An array of 64-bit unsigned BigInts
 10. Float16Array: An array of 16-bit floating point numbers
 11. Float32Array: An array of 32-bit floating point numbers
 12. Float64Array: An array of 64-bit floating point numbers

 For example, you can create an array of 8-bit signed integers as below

      ```javascript
      const a = new Int8Array();
      // You can pre-allocate n bytes
      const bytes = 1024;
      const a = new Int8Array(bytes);
      ```

---

## What are the advantages of module loaders

- id: sudheerj-js-323
- tags: javascript, what-are-the-advantages-of-module-loader
- level: junior

The module loaders provides the below features,

 1. Dynamic loading
 2. State isolation
 3. Global namespace isolation
 4. Compilation hooks
 5. Nested virtualization

---

## What is collation

- id: sudheerj-js-324
- tags: javascript, what-is-collation
- level: junior

Collation is used for sorting a set of strings and searching within a set of strings. It is parameterized by locale and aware of Unicode. Let's take comparison and sorting features,

 1. **Comparison:**

      ```javascript
      var list = ["ä", "a", "z"]; // In German,  "ä" sorts with "a" Whereas in Swedish, "ä" sorts after "z"
      var l10nDE = new Intl.Collator("de");
      var l10nSV = new Intl.Collator("sv");
      console.log(l10nDE.compare("ä", "z") === -1); // true
      console.log(l10nSV.compare("ä", "z") === +1); // true
      ```

 2. **Sorting:**

      ```javascript
      var list = ["ä", "a", "z"]; // In German,  "ä" sorts with "a" Whereas in Swedish, "ä" sorts after "z"
      var l10nDE = new Intl.Collator("de");
      var l10nSV = new Intl.Collator("sv");
      console.log(list.sort(l10nDE.compare)); // [ "a", "ä", "z" ]
      console.log(list.sort(l10nSV.compare)); // [ "a", "z", "ä" ]
      ```

---

## What is for...of statement

- id: sudheerj-js-325
- tags: javascript, what-is-for-of-statement
- level: junior

The for...of statement creates a loop iterating over iterable objects or elements such as built-in String, Array, Array-like objects (like arguments or NodeList), TypedArray, Map, Set, and user-defined iterables. The basic usage of for...of statement on arrays would be as below,

      ```javascript
      let arrayIterable = [10, 20, 30, 40, 50];

      for (let value of arrayIterable) {
        value++;
        console.log(value); // 11 21 31 41 51
      }
      ```

---

## What is the output of below spread operator array

- id: sudheerj-js-326
- tags: javascript, what-is-the-output-of-below-spread-opera
- level: junior

```
      [..."John Resig"];
      ```

 The output of the array is ['J', 'o', 'h', 'n', ' ', 'R', 'e', 's', 'i', 'g']

 **Explanation:** The string is an iterable type and the spread operator within an array maps every character of an iterable to one element. Hence, each character of a string becomes an element within an Array.

---

## Is PostMessage secure

- id: sudheerj-js-327
- tags: javascript, is-postmessage-secure
- level: middle

Yes, postMessages can be considered very secure as long as the programmer/developer is careful about checking the origin and source of an arriving message. But if you try to send/receive a message without verifying its source will create cross-site scripting attacks.

---

## What are the problems with postmessage target origin as wildcard

- id: sudheerj-js-328
- tags: javascript, what-are-the-problems-with-postmessage-t
- level: junior

The second argument of postMessage method specifies which origin is allowed to receive the message. If you use the wildcard “\*” as an argument then any origin is allowed to receive the message. In this case, there is no way for the sender window to know if the target window is at the target origin when sending the message. If the target window has been navigated to another origin, the other origin would receive the data. Hence, this may lead to XSS vulnerabilities.

      ```javascript
      targetWindow.postMessage(message, "*");
      ```

---

## How do you avoid receiving postMessages from attackers

- id: sudheerj-js-329
- tags: javascript, how-do-you-avoid-receiving-postmessages-
- level: middle

Since the listener listens for any message, an attacker can trick the application by sending a message from the attacker’s origin, which gives an impression that the receiver received the message from the actual sender’s window. You can avoid this issue by validating the origin of the message on the receiver's end using the “message.origin” attribute.

 For example, let's check the sender's origin [http://www.some-sender.com](http://www.some-sender.com) on receiver side [www.some-receiver.com](www.some-receiver.com),

      ```javascript
      //Listener on http://www.some-receiver.com/
      window.addEventListener("message", function(message){
          if(/^http://www\.some-sender\.com$/.test(message.origin)){
               console.log('You received the data from valid sender', message.data);
         }
      });
      ```

---

## Can I avoid using postMessages completely

- id: sudheerj-js-330
- tags: javascript, can-i-avoid-using-postmessages-completel
- level: middle

You cannot avoid using postMessages completely(or 100%). Even though your application doesn’t use postMessage considering the risks, a lot of third party scripts use postMessage to communicate with the third party service. So your application might be using postMessage without your knowledge.

---

## Is postMessages synchronous

- id: sudheerj-js-331
- tags: javascript, is-postmessages-synchronous
- level: middle

The postMessages are synchronous in IE8 browser but they are asynchronous in IE9 and all other modern browsers (i.e, IE9+, Firefox, Chrome, Safari).Due to this asynchronous behaviour, we use a callback mechanism when the postMessage is returned.

---

## What paradigm is Javascript

- id: sudheerj-js-332
- tags: javascript, what-paradigm-is-javascript
- level: middle

JavaScript is a multi-paradigm language, supporting imperative/procedural programming, Object-Oriented Programming and functional programming. JavaScript supports Object-Oriented Programming with prototypical inheritance.

---

## What is the difference between internal and external javascript

- id: sudheerj-js-333
- tags: javascript, what-is-the-difference-between-internal-
- level: junior

**Internal JavaScript:** It is the source code within the script tag.
 **External JavaScript:** The source code is stored in an external file(stored with .js extension) and referred with in the tag.

---

## Is JavaScript faster than server side script

- id: sudheerj-js-334
- tags: javascript, is-javascript-faster-than-server-side-sc
- level: middle

Yes, JavaScript is faster than server side scripts. Because JavaScript is a client-side script it does not require any web server’s help for its computation or calculation. So JavaScript is always faster than any server-side script like ASP, PHP, etc.

---

## How do you get the status of a checkbox

- id: sudheerj-js-335
- tags: javascript, how-do-you-get-the-status-of-a-checkbox
- level: middle

You can apply the `checked` property on the selected checkbox in the DOM. If the value is `true` it means the checkbox is checked, otherwise it is unchecked. For example, the below HTML checkbox element can be access using javascript as below:

      ```html
      <input type="checkbox" id="checkboxname" value="Agree" />
      Agree the conditions
      <br />
      ```

      ```javascript
      console.log(document.getElementById(‘checkboxname’).checked); // true or false
      ```

---

## What is the purpose of double tilde operator

- id: sudheerj-js-336
- tags: javascript, what-is-the-purpose-of-double-tilde-oper
- level: junior

The double tilde operator(~~) is known as double NOT bitwise operator. This operator is a slightly quicker substitute for Math.floor().

---

## How do you convert character to ASCII code

- id: sudheerj-js-337
- tags: javascript, how-do-you-convert-character-to-ascii-co
- level: middle

You can use the `String.prototype.charCodeAt()` method to convert string characters to ASCII numbers. For example, let's find ASCII code for the first letter of 'ABC' string,

      ```javascript
      "ABC".charCodeAt(0); // returns 65
      ```

 Whereas `String.fromCharCode()` method converts numbers to equal ASCII characters.

      ```javascript
      String.fromCharCode(65, 66, 67); // returns 'ABC'
      ```

---

## What is ArrayBuffer

- id: sudheerj-js-338
- tags: javascript, what-is-arraybuffer
- level: junior

An ArrayBuffer object is used to represent a generic, fixed-length raw binary data buffer. You can create it as below,

      ```javascript
      let buffer = new ArrayBuffer(16); // create a buffer of length 16
      alert(buffer.byteLength); // 16
      ```

 To manipulate an ArrayBuffer, we need to use a “view” object.

      ```javascript
      //Create a DataView referring to the buffer
      let view = new DataView(buffer);
      ```

---

## What is the output of below string expression

- id: sudheerj-js-339
- tags: javascript, what-is-the-output-of-below-string-expre
- level: junior

```
      console.log("Welcome to JS world"[0]);
      ```

 The output of the above expression is "W".
 **Explanation:** The bracket notation with specific index on a string returns the character at a specific location. Hence, it returns the character "W" of the string. Since this is not supported in IE7 and below versions, you may need to use the .charAt() method to get the desired result.

---

## What is the purpose of Error object

- id: sudheerj-js-340
- tags: javascript, what-is-the-purpose-of-error-object
- level: junior

The Error constructor creates an error object and the instances of error objects are thrown when runtime errors occur. The Error object can also be used as a base object for user-defined exceptions. The syntax of error object would be as below,

      ```javascript
      new Error([message[, fileName[, lineNumber]]])
      ```

 You can throw user defined exceptions or errors using Error object in try...catch block as below,

      ```javascript
      try {
        if (withdraw > balance)
          throw new Error("Oops! You don't have enough balance");
      } catch (e) {
        console.log(e.name + ": " + e.message);
      }
      ```

---

## What is the purpose of EvalError object

- id: sudheerj-js-341
- tags: javascript, what-is-the-purpose-of-evalerror-object
- level: junior

The EvalError object indicates an error regarding the global `eval()` function. Even though this exception is not thrown by JavaScript anymore, the EvalError object remains for compatibility. The syntax of this expression would be as below,

      ```javascript
      new EvalError([message[, fileName[, lineNumber]]])
      ```

 You can throw EvalError with in try...catch block as below,

      ```javascript
      try {
        throw new EvalError('Eval function error', 'someFile.js', 100);
      } catch (e) {
        console.log(e.message, e.name, e.fileName);              // "Eval function error", "EvalError", "someFile.js"
      ```

---

## What are the list of cases error thrown from non-strict mode to strict mode

- id: sudheerj-js-342
- tags: javascript, what-are-the-list-of-cases-error-thrown-
- level: junior

When you apply 'use strict'; syntax, some of the below cases will throw a SyntaxError before executing the script

 1. When you use Octal syntax

      ```javascript
      var n = 022;
      ```

 2. Using `with` statement
 3. When you use delete operator on a variable name
 4. Using eval or arguments as variable or function argument name
 5. When you use newly reserved keywords
 6. When you declare a function in a block and access it from outside of the block

      ```javascript
      if (someCondition) {
        function f() {}
      }
      f(); // ReferenceError: f is not defined
      ```

 Hence, the errors from above cases are helpful to avoid errors in development/production environments.

---

## Do all objects have prototypes

- id: sudheerj-js-343
- tags: javascript, do-all-objects-have-prototypes
- level: middle

No. All objects have prototypes except two exceptions:
 * **Object.prototype** itself — This is the base object in the prototype chain, and **its prototype is** `null`.
 * **Objects created with** `**Object.create(null)**` — These are deliberately created with **no prototype**, so they don’t inherit from `Object.prototype`.

 All other standard objects do have a prototype.

---

## What is the difference between a parameter and an argument

- id: sudheerj-js-344
- tags: javascript, what-is-the-difference-between-a-paramet
- level: junior

Parameter is the variable name of a function definition whereas an argument represents the value given to a function when it is invoked. Let's explain this with a simple function

      ```javascript
      function myFunction(parameter1, parameter2, parameter3) {
        console.log(arguments[0]); // "argument1"
        console.log(arguments[1]); // "argument2"
        console.log(arguments[2]); // "argument3"
      }
      myFunction("argument1", "argument2", "argument3");
      ```

---

## What is the purpose of some method in arrays

- id: sudheerj-js-345
- tags: javascript, what-is-the-purpose-of-some-method-in-ar
- level: junior

The some() method is used to test whether at least one element in the array passes the test implemented by the provided function. The method returns a boolean value. Let's take an example to test for any odd elements,

      ```javascript
      var array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

      var odd = (element) => element % 2 !== 0;

      console.log(array.some(odd)); // true (the odd element exists)
      ```

---

## How do you combine two or more arrays

- id: sudheerj-js-346
- tags: javascript, how-do-you-combine-two-or-more-arrays
- level: middle

The concat() method is used to join two or more arrays by returning a new array containing all the elements. The syntax would be as below,

      ```javascript
      array1.concat(array2, array3, ..., arrayX)
      ```

 Let's take an example of array's concatenation with veggies and fruits arrays,

      ```javascript
      var veggies = ["Tomato", "Carrot", "Cabbage"];
      var fruits = ["Apple", "Orange", "Pears"];
      var veggiesAndFruits = veggies.concat(fruits);
      console.log(veggiesAndFruits); // Tomato, Carrot, Cabbage, Apple, Orange, Pears
      ```

---

## What is the difference between Shallow and Deep copy

- id: sudheerj-js-347
- tags: javascript, what-is-the-difference-between-shallow-a
- level: senior

There are two ways to copy an object,

 **Shallow Copy:**
 Shallow copy is a bitwise copy of an object. A new object is created that has an exact copy of the values in the original object. If any of the fields of the object are references to other objects, just the reference addresses are copied i.e., only the memory address is copied.

 **Example**

      ```javascript
      var empDetails = {
        name: "John",
        age: 25,
        expertise: "Software Developer",
      };
      ```

 to create a duplicate

      ```javascript
      var empDetailsShallowCopy = empDetails; //Shallow copying!
      ```

 if we change some property value in the duplicate one like this:

      ```javascript
      empDetailsShallowCopy.name = "Johnson";
      ```

 The above statement will also change the name of `empDetails`, since we have a shallow copy. That means we're losing the original data as well.

 **Deep copy:**
 A deep copy copies all fields, and makes copies of dynamically allocated memory pointed to by the fields. A deep copy occurs when an object is copied along with the objects to which it refers.

 **Example**

      ```javascript
      var empDetails = {
        name: "John",
        age: 25,
        expertise: "Software Developer",
      };
      ```

 Create a deep copy by using the properties from the original object into new variable

      ```javascript
      var empDetailsDeepCopy = {
        name: empDetails.name,
        age: empDetails.age,
        expertise: empDetails.expertise,
      };
      ```

 Now if you change `empDetailsDeepCopy.name`, it will only affect `empDetailsDeepCopy` & not `empDetails`

---

## How do you create specific number of copies of a string

- id: sudheerj-js-348
- tags: javascript, how-do-you-create-specific-number-of-cop
- level: middle

The `repeat()` method is used to construct and return a new string which contains the specified number of copies of the string on which it was called, concatenated together. Remember that this method has been added to the ECMAScript 2015 specification.
 Let's take an example of Hello string to repeat it 4 times,

      ```javascript
      "Hello".repeat(4); // 'HelloHelloHelloHello'
      ```

---

## How do you return all matching strings against a regular expression

- id: sudheerj-js-349
- tags: javascript, how-do-you-return-all-matching-strings-a
- level: middle

The `matchAll()` method can be used to return an iterator of all results matching a string against a regular expression. For example, the below example returns an array of matching string results against a regular expression,

      ```javascript
      let regexp = /Hello(\d?)/g;
      let greeting = "Hello1Hello2Hello3";

      let greetingList = [...greeting.matchAll(regexp)];

      console.log(greetingList[0][0]); //Hello1
      console.log(greetingList[1][0]); //Hello2
      console.log(greetingList[2][0]); //Hello3
      ```

---

## How do you trim a string at the beginning or ending

- id: sudheerj-js-350
- tags: javascript, how-do-you-trim-a-string-at-the-beginnin
- level: middle

The `trim` method of string prototype is used to trim on both sides of a string. But if you want to trim especially at the beginning or ending of the string then you can use `trimStart/trimLeft` and `trimEnd/trimRight` methods. Let's see an example of these methods on a greeting message,

      ```javascript
      var greeting = "   Hello, Goodmorning!   ";

      console.log(greeting); // "   Hello, Goodmorning!   "
      console.log(greeting.trimStart()); // "Hello, Goodmorning!   "
      console.log(greeting.trimLeft()); // "Hello, Goodmorning!   "

      console.log(greeting.trimEnd()); // "   Hello, Goodmorning!"
      console.log(greeting.trimRight()); // "   Hello, Goodmorning!"
      ```

---

## What is the output of below console statement with unary operator

- id: sudheerj-js-351
- tags: javascript, what-is-the-output-of-below-console-stat
- level: junior

Let's take console statement with unary operator as given below,

      ```javascript
      console.log(+"Hello"); // NaN
      ```

 The output of the above console log statement returns NaN. Because the element is prefixed by the unary operator and the JavaScript interpreter will try to convert that element into a number type. Since the conversion fails, the value of the statement results in NaN value.

---

## Does javascript uses mixins

- id: sudheerj-js-352
- tags: javascript, does-javascript-uses-mixins
- level: middle

JavaScript does not have built-in support for mixins as a formal language feature. However, developers commonly implement mixins using various patterns to enable code reuse and composition.

 A mixin is a way to add reusable functionality from one or more objects into a class or another object, without using classical inheritance. It promotes object composition by combining behaviors or properties from different sources into a single destination.

---

## Mixin Example using Object composition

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

## Benefits

- id: sudheerj-js-354
- tags: javascript, benefits
- level: middle

- Avoids deep inheritance hierarchies
 - Encourages composition over inheritance
 - Promotes reusable and modular code
 
 Modern JavaScript favors mixin alternatives like composition, delegation, higher-order functions, and class mixins to promote reusable and modular code. Libraries like Lodash offer utilities for object composition, while frameworks like Vue.js provide built-in mixin features to promote reusable and modular code.

---

## What is a thunk function

- id: sudheerj-js-355
- tags: javascript, what-is-a-thunk-function
- level: junior

A thunk is just a function which delays the evaluation of the value. It doesn’t take any arguments but gives the value whenever you invoke the thunk. i.e, It is used not to execute now but it will be sometime in the future. Let's take a synchronous example,

      ```javascript
      const add = (x, y) => x + y;

      const thunk = () => add(2, 3);

      thunk(); // 5
      ```

---

## What are asynchronous thunks

- id: sudheerj-js-356
- tags: javascript, what-are-asynchronous-thunks
- level: junior

The asynchronous thunks are useful to make network requests. Let's see an example of network requests,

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

 The `getData` function won't be called immediately but it will be invoked only when the data is available from API endpoint. The setTimeout function is also used to make our code asynchronous. The best real time example is redux state management library which uses the asynchronous thunks to delay the actions to dispatch.

---

## What is the output of below function calls

- id: sudheerj-js-357
- tags: javascript, what-is-the-output-of-below-function-cal
- level: junior

**Code snippet:**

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

 **Output:**

 The output is 40 and NaN. Remember that diameter is a regular function, whereas the value of perimeter is an arrow function. The `this` keyword of a regular function(i.e, diameter) refers to the surrounding scope which is a class(i.e, Shape object). Whereas this keyword of perimeter function refers to the surrounding scope which is a window object. Since there is no radius property on window objects it returns an undefined value and the multiple of number value returns NaN value.

---

## How to remove all line breaks from a string

- id: sudheerj-js-358
- tags: javascript, how-to-remove-all-line-breaks-from-a-str
- level: middle

The easiest approach is using regular expressions to detect and replace newlines in the string. In this case, we use replace function along with string to replace with, which in our case is an empty string.

      ```javascript
      function remove_linebreaks( var message ) {
          return message.replace( /[\r\n]+/gm, "" );
      }
      ```

 In the above expression, g and m are for global and multiline flags.

---

## What is the difference between reflow and repaint

- id: sudheerj-js-359
- tags: javascript, what-is-the-difference-between-reflow-an
- level: junior

A _repaint_ occurs when changes are made which affect the visibility of an element, but not its layout. Examples of this include outline, visibility, or background color. A _reflow_ involves changes that affect the layout of a portion of the page (or the whole page). Resizing the browser window, changing the font, content changing (such as user typing text), using JavaScript methods involving computed styles, adding or removing elements from the DOM, and changing an element's classes are a few of the things that can trigger reflow. Reflow of an element causes the subsequent reflow of all child and ancestor elements as well as any elements following it in the DOM.

---

## What happens with negating an array

- id: sudheerj-js-360
- tags: javascript, what-happens-with-negating-an-array
- level: middle

Negating an array with `!` character will coerce the array into a boolean. Since Arrays are considered to be truthy So negating it will return `false`.

      ```javascript
      console.log(![]); // false
      ```

---

## What happens if we add two arrays

- id: sudheerj-js-361
- tags: javascript, what-happens-if-we-add-two-arrays
- level: middle

If you add two arrays together, it will convert them both to strings and concatenate them. For example, the result of adding arrays would be as below,

      ```javascript
      console.log(["a"] + ["b"]); // "ab"
      console.log([] + []); // ""
      console.log(![] + []); // "false", because ![] returns false.
      ```

---

## What is the output of prepend additive operator on falsy values

- id: sudheerj-js-362
- tags: javascript, what-is-the-output-of-prepend-additive-o
- level: junior

If you prepend the additive(+) operator on falsy values(null, undefined, NaN, false, ""), the falsy value converts to a number value zero. Let's display them on browser console as below,

      ```javascript
      console.log(+null); // 0
      console.log(+undefined); // NaN
      console.log(+false); // 0
      console.log(+NaN); // NaN
      console.log(+""); // 0
      ```

---

## How do you create self string using special characters

- id: sudheerj-js-363
- tags: javascript, how-do-you-create-self-string-using-spec
- level: middle

The self string can be formed with the combination of `[]()!+` characters. You need to remember the below conventions to achieve this pattern.

 1. Since Arrays are truthful values, negating the arrays will produce false: ![] === false
 2. As per JavaScript coercion rules, the addition of arrays together will toString them: [] + [] === ""
 3. Prepend an array with + operator will convert an array to false, the negation will make it true and finally converting the result will produce value '1': +(!(+[])) === 1

 By applying the above rules, we can derive below conditions

      ```javascript
      (![] + [] === "false" + !+[]) === 1;
      ```

 Now the character pattern would be created as below,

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

## How do you remove falsy values from an array

- id: sudheerj-js-364
- tags: javascript, how-do-you-remove-falsy-values-from-an-a
- level: middle

You can apply the filter method on the array by passing Boolean as a parameter. This way it removes all falsy values(0, undefined, null, false and "") from the array.

      ```javascript
      const myArray = [false, null, 1, 5, undefined];
      myArray.filter(Boolean); // [1, 5] // is same as myArray.filter(x => x);
      ```

---

## How do you get unique values of an array

- id: sudheerj-js-365
- tags: javascript, how-do-you-get-unique-values-of-an-array
- level: middle

You can get unique values of an array with the combination of `Set` and rest expression/spread(...) syntax.

      ```javascript
      console.log([...new Set([1, 2, 4, 4, 3])]); // [1, 2, 4, 3]
      ```

---

## What is destructuring aliases

- id: sudheerj-js-366
- tags: javascript, what-is-destructuring-aliases
- level: junior

Sometimes you would like to have a destructured variable with a different name than the property name. In that case, you'll use a `: newName` to specify a name for the variable. This process is called destructuring aliases.

      ```javascript
      const obj = { x: 1 };
      // Grabs obj.x as { otherName }
      const { x: otherName } = obj;
      ```

---

## How do you map the array values without using map method

- id: sudheerj-js-367
- tags: javascript, how-do-you-map-the-array-values-without-
- level: middle

You can map the array values without using the `map` method by just using the `from` method of Array. Let's map city names from Countries array,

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

## How do you empty an array

- id: sudheerj-js-368
- tags: javascript, how-do-you-empty-an-array
- level: middle

You can empty an array quickly by setting the array length to zero.

      ```javascript
      let cities = ["Singapore", "Delhi", "London"];
      cities.length = 0; // cities becomes []
      ```

---

## How do you round numbers to certain decimals

- id: sudheerj-js-369
- tags: javascript, how-do-you-round-numbers-to-certain-deci
- level: middle

You can round numbers to a certain number of decimals using `toFixed` method from native javascript.

      ```javascript
      let pie = 3.141592653;
      pie = pie.toFixed(3); // 3.142
      ```

---

## What is the easiest way to convert an array to an object

- id: sudheerj-js-370
- tags: javascript, what-is-the-easiest-way-to-convert-an-ar
- level: junior

You can convert an array to an object with the same data using spread(...) operator.

      ```javascript
      var fruits = ["banana", "apple", "orange", "watermelon"];
      var fruitsObject = { ...fruits };
      console.log(fruitsObject); // {0: "banana", 1: "apple", 2: "orange", 3: "watermelon"}
      ```

---

## How do you create an array with some data

- id: sudheerj-js-371
- tags: javascript, how-do-you-create-an-array-with-some-dat
- level: middle

You can create an array with some data or an array with the same values using `fill` method.

      ```javascript
      var newArray = new Array(5).fill("0");
      console.log(newArray); // ["0", "0", "0", "0", "0"]
      ```

---

## What are the placeholders from console object

- id: sudheerj-js-372
- tags: javascript, what-are-the-placeholders-from-console-o
- level: junior

Below are the list of placeholders available from console object,

 1. %o — It takes an object,
 2. %s — It takes a string,
 3. %d — It is used for a decimal or integer
 These placeholders can be represented in the console.log as below

      ```javascript
      const user = { name: "John", id: 1, city: "Delhi" };
      console.log(
        "Hello %s, your details %o are available in the object form",
        "John",
        user
      ); // Hello John, your details {name: "John", id: 1, city: "Delhi"} are available in object
      ```

---

## Is it possible to add CSS to console messages

- id: sudheerj-js-373
- tags: javascript, is-it-possible-to-add-css-to-console-mes
- level: middle

Yes, you can apply CSS styles to console messages similar to html text on the web page.

      ```javascript
      console.log(
        "%c The text has blue color, with large font and red background",
        "color: blue; font-size: x-large; background: red"
      );
      ```

 The text will be displayed as below,
 ![Screenshot](images/console-css.png)

 **Note:** All CSS styles can be applied to console messages.

---

## What is the purpose of dir method of console object

- id: sudheerj-js-374
- tags: javascript, what-is-the-purpose-of-dir-method-of-con
- level: junior

The `console.dir()` is used to display an interactive list of the properties of the specified JavaScript object as JSON.

      ```javascript
      const user = { name: "John", id: 1, city: "Delhi" };
      console.dir(user);
      ```

 The user object displayed in JSON representation
 ![Screenshot](images/console-dir.png)

---

## Is it possible to debug HTML elements in console

- id: sudheerj-js-375
- tags: javascript, is-it-possible-to-debug-html-elements-in
- level: middle

Yes, it is possible to get and debug HTML elements in the console just like inspecting elements.

      ```javascript
      const element = document.getElementsByTagName("body")[0];
      console.log(element);
      ```

 It prints the HTML element in the console,

 ![Screenshot](images/console-html.png)

---

## How do you display data in a tabular format using console object

- id: sudheerj-js-376
- tags: javascript, how-do-you-display-data-in-a-tabular-for
- level: middle

The `console.table()` is used to display data in the console in a tabular format to visualize complex arrays or objects.

      ```js
      const users = [
        { name: "John", id: 1, city: "Delhi" },
        { name: "Max", id: 2, city: "London" },
        { name: "Rod", id: 3, city: "Paris" },
      ];
      console.table(users);
      ```

 The data visualized in a table format,

 ![Screenshot](images/console-table.png)
 **Not:** Remember that `console.table()` is not supported in IE.

---

## How do you verify that an argument is a Number or not

- id: sudheerj-js-377
- tags: javascript, how-do-you-verify-that-an-argument-is-a-
- level: middle

The combination of IsNaN and isFinite methods are used to confirm whether an argument is a number or not.

      ```javascript
      function isNumber(n) {
        return !isNaN(parseFloat(n)) && isFinite(n);
      }
      ```

---

## How do you create copy to clipboard button

- id: sudheerj-js-378
- tags: javascript, how-do-you-create-copy-to-clipboard-butt
- level: middle

You need to select the content(using .select() method) of the input element and execute the copy command with execCommand (i.e, execCommand('copy')). You can also execute other system commands like cut and paste.

      ```javascript
      document.querySelector("#copy-button").onclick = function () {
        // Select the content
        document.querySelector("#copy-input").select();
        // Copy to the clipboard
        document.execCommand("copy");
      };
      ```

---

## What is the shortcut to get timestamp

- id: sudheerj-js-379
- tags: javascript, what-is-the-shortcut-to-get-timestamp
- level: junior

You can use `new Date().getTime()` to get the current timestamp. There is an alternative shortcut to get the value.

      ```javascript
      console.log(+new Date());
      console.log(Date.now());
      ```

---

## How do you flattening multi dimensional arrays

- id: sudheerj-js-380
- tags: javascript, how-do-you-flattening-multi-dimensional-
- level: middle

Flattening bi-dimensional arrays is trivial with Spread operator.

      ```javascript
      const biDimensionalArr = [11, [22, 33], [44, 55], [66, 77], 88, 99];
      const flattenArr = [].concat(...biDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
      ```

 But you can make it work with multi-dimensional arrays by recursive calls,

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

 Also you can use the `flat` method of Array.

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

## What is the easiest multi condition checking

- id: sudheerj-js-381
- tags: javascript, what-is-the-easiest-multi-condition-chec
- level: junior

You can use `indexOf` to compare input with multiple values instead of checking each value as one condition.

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

## How do you capture browser back button

- id: sudheerj-js-382
- tags: javascript, how-do-you-capture-browser-back-button
- level: middle

The `beforeunload` event is triggered when the window, the document and its resources are about to be unloaded. This event is helpful to warn users about losing the current data and detect back button event.

      ```javascript
      window.addEventListener("beforeunload", () => {
        console.log("Clicked browser back button");
      });
      ```

 You can also use `popstate` event to detect the browser back button.
 **Note:** The history entry has been activated using `history.pushState` method.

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

 In the preceeding code, When the box element clicked, its background color appears in blue color and changed to while color upon clicking the browser back button using `popstate` event handler. The `state` property of `popstate` contains the copy of history entry's state object.

---

## How do you disable right click in the web page

- id: sudheerj-js-383
- tags: javascript, how-do-you-disable-right-click-in-the-we
- level: middle

The right click on the page can be disabled by returning false from the `oncontextmenu` attribute on the body element.

     ```html
     <body oncontextmenu="return false;"></body>
     ```

---

## What are wrapper objects

- id: sudheerj-js-384
- tags: javascript, what-are-wrapper-objects
- level: junior

Primitive Values like string,number and boolean don't have properties and methods but they are temporarily converted or coerced to an object(Wrapper object) when you try to perform actions on them. For example, if you apply toUpperCase() method on a primitive string value, it does not throw an error but returns uppercase of the string.

     ```javascript
     let name = "john";

     console.log(name.toUpperCase()); // Behind the scenes treated as console.log(new String(name).toUpperCase());
     ```

 i.e, Every primitive except null and undefined have Wrapper Objects and the list of wrapper objects are String,Number,Boolean,Symbol and BigInt.

---

## What is AJAX

- id: sudheerj-js-385
- tags: javascript, what-is-ajax
- level: junior

AJAX stands for Asynchronous JavaScript and XML and it is a group of related technologies(HTML, CSS, JavaScript, XMLHttpRequest API etc) used to display data asynchronously. i.e. We can send data to the server and get data from the server without reloading the web page.

---

## What are the different ways to deal with Asynchronous Code

- id: sudheerj-js-386
- tags: javascript, what-are-the-different-ways-to-deal-with
- level: junior

Below are the list of different ways to deal with Asynchronous code.

 1. Callbacks
 2. Promises
 3. Async/await
 4. Third-party libraries such as async.js,bluebird etc

---

## How to cancel a fetch request

- id: sudheerj-js-387
- tags: javascript, how-to-cancel-a-fetch-request
- level: middle

Until a few days back, One shortcoming of native promises is no direct way to cancel a fetch request. But the new `AbortController` from js specification allows you to use a signal to abort one or multiple fetch calls.
 The basic flow of cancelling a fetch request would be as below,

 1. Create an `AbortController` instance
 2. Get the signal property of an instance and pass the signal as a fetch option for signal
 3. Call the AbortController's abort property to cancel all fetches that use that signal
 For example, passing the same signal to multiple fetch calls will cancel all requests with that signal,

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

## What is web speech API

- id: sudheerj-js-388
- tags: javascript, what-is-web-speech-api
- level: junior

Web speech API is used to enable modern browsers recognize and synthesize speech(i.e, voice data into web apps). This API was introduced by W3C Community in the year 2012. It has two main parts:

 1. **SpeechRecognition (Asynchronous Speech Recognition or Speech-to-Text):** It provides the ability to recognize voice context from an audio input and respond accordingly. This is accessed by the `SpeechRecognition` interface.
 The example below shows how to use this API to get text from speech,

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

 In this API, browser is going to ask you for permission to use your microphone

 2. **SpeechSynthesis (Text-to-Speech):** It provides the ability to recognize voice context from an audio input and respond. This is accessed by the `SpeechSynthesis` interface.
 For example, the below code is used to get voice/speech from text,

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

## What is minimum timeout throttling

- id: sudheerj-js-389
- tags: javascript, what-is-minimum-timeout-throttling
- level: junior

Both browser and NodeJS javascript environments throttles with a minimum delay that is greater than 0ms. That means even though setting a delay of 0ms will not happen instantaneously.
 **Browsers:** They have a minimum delay of 4ms. This throttle occurs when successive calls are triggered due to callback nesting(certain depth) or after a certain number of successive intervals.
 Note: The older browsers have a minimum delay of 10ms.
 **Nodejs:** They have a minimum delay of 1ms. This throttle happens when the delay is larger than 2147483647 or less than 1.
 The best example to explain this timeout throttling behavior is the order of below code snippet.

     ```javascript
     function runMeFirst() {
       console.log("My script is initialized");
     }
     setTimeout(runMeFirst, 0);
     console.log("Script loaded");
     ```

 and the output would be in

     ```cmd
     Script loaded
     My script is initialized
     ```

 If you don't use `setTimeout`, the order of logs will be sequential.

     ```javascript
     function runMeFirst() {
       console.log("My script is initialized");
     }
     runMeFirst();
     console.log("Script loaded");
     ```

 and the output is,

     ```cmd
     My script is initialized
     Script loaded
     ```

---

## How do you implement zero timeout in modern browsers

- id: sudheerj-js-390
- tags: javascript, how-do-you-implement-zero-timeout-in-mod
- level: middle

You can't use setTimeout(fn, 0) to execute the code immediately due to minimum delay of greater than 0ms. But you can use window.postMessage() to achieve this behavior.

---

## What are tasks in event loop

- id: sudheerj-js-391
- tags: javascript, what-are-tasks-in-event-loop
- level: senior

A task is any javascript code/program which is scheduled to be run by the standard mechanisms such as initially starting to run a program, run an event callback, or an interval or timeout being fired. All these tasks are scheduled on a task queue.
 Below are the list of use cases to add tasks to the task queue,

 1. When a new javascript program is executed directly from console or running by the ` ` element, the task will be added to the task queue.
 2. When an event fires, the event callback added to task queue
 3. When a setTimeout or setInterval is reached, the corresponding callback added to task queue

---

## What is microtask

- id: sudheerj-js-392
- tags: javascript, what-is-microtask
- level: senior

A microtask is a type of JavaScript callback that is scheduled to run immediately after the currently executing script and before the next event loop tick. Microtasks are executed after the current task completes and before any new tasks (macrotasks) are run. This ensures a fast and predictable update cycle.

 Common sources of microtasks stored in the microtask queue include:

 1. **Promises:**
 When a Promise is resolved or rejected, its `.then()`, `.catch()`, and `.finally()` callbacks are placed in the microtask queue.

        ```javascript
        Promise.resolve().then(() => {
         console.log('Microtask from a Promise');
        });
        ```

 2. **queueMicrotask():**
 
 A method that explicitly schedules a function to be run in the microtask queue.

         ```javascript
          queueMicrotask(() => {
             console.log('Microtask from  queueMicrotask');
           });
         ```

 3. **MutationObserver callbacks:**

 Observers changes in the DOM and triggers a callback as a microtask.

         ```javascript
            const observer = new MutationObserver(() => {
              console.log('Microtask from MutationObserver');
            })
            observer.observe(document.body, {childList: true});
         ```

 4. **await:** 
 Await internally uses Promises, so the code after `await` is scheduled as a microtask.

         ```javascript
          async function asyncFunction() {
            await null;
            console.log('Microtask from Await'); // Schedule this code as microtask
          }
         ```
 **Note:** All of these microtasks are processed in the same turn of the event loop.

---

## What are different event loops

- id: sudheerj-js-393
- tags: javascript, what-are-different-event-loops
- level: senior

In JavaScript, there are multiple event loops that can be used depending on the context of your application. The most common event loops are:

 1. The Browser Event Loop
 2. The Node.js Event Loop

- Browser Event Loop: The Browser Event Loop is used in client-side JavaScript applications and is responsible for handling events that occur within the browser environment, such as user interactions (clicks, keypresses, etc.), HTTP requests, and other asynchronous actions.

- The Node.js Event Loop is used in server-side JavaScript applications and is responsible for handling events that occur within the Node.js runtime environment, such as file I/O, network I/O, and other asynchronous actions.

---

## What is the purpose of queueMicrotask

- id: sudheerj-js-394
- tags: javascript, what-is-the-purpose-of-queuemicrotask
- level: senior

The `queueMicrotask` function is used to schedule a microtask, which is a function that will be executed asynchronously in the microtask queue. The purpose of `queueMicrotask` is to ensure that a function is executed after the current task has finished, but before the browser performs any rendering or handles user events.

 Example:

     ```javascript
     console.log("Start"); //1

     queueMicrotask(() => {
       console.log("Inside microtask"); // 3
     });

     console.log("End"); //2
     ```

 By using queueMicrotask, you can ensure that certain tasks or callbacks are executed at the earliest opportunity during the JavaScript event loop, making it useful for performing work that needs to be done asynchronously but with higher priority than regular `setTimeout` or `setInterval` callbacks.

---

## How do you use javascript libraries in typescript file

- id: sudheerj-js-395
- tags: javascript, how-do-you-use-javascript-libraries-in-t
- level: middle

It is known that not all JavaScript libraries or frameworks have TypeScript declaration files. But if you still want to use libraries or frameworks in your TypeScript files without getting compilation errors, the only solution is `declare` keyword along with a variable declaration. For example, let's imagine you have a library called `customLibrary` that doesn’t have a TypeScript declaration and have a namespace called `customLibrary` in the global namespace. You can use this library in typescript code as below,

     ```javascript
     declare var customLibrary;
     ```

 In the runtime, typescript will provide the type to the `customLibrary` variable as `any` type. The another alternative without using declare keyword is below

     ```javascript
     var customLibrary: any;
     ```

---

## What are the differences between promises and observables

- id: sudheerj-js-396
- tags: javascript, what-are-the-differences-between-promise
- level: senior

Some of the major difference in a tabular form

 | Promises | Observables |
 | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
 | Emits only a single value at a time | Emits multiple values over a period of time(stream of values ranging from 0 to multiple) |
 | Eager in nature; they are going to be called immediately | Lazy in nature; they require subscription to be invoked |
 | Promise is always asynchronous even though it resolved immediately | Observable can be either synchronous or asynchronous |
 | Doesn't provide any operators | Provides operators such as map, forEach, filter, reduce, retry, and retryWhen etc |
 | Cannot be canceled | Canceled by using unsubscribe() method |

---

## What is heap

- id: sudheerj-js-397
- tags: javascript, what-is-heap
- level: junior

Heap(Or memory heap) is the memory location where objects are stored when we define variables. i.e, This is the place where all the memory allocations and de-allocation take place. Both heap and call-stack are two containers of JS runtime.
 Whenever runtime comes across variables and function declarations in the code it stores them in the Heap.

 ![Screenshot](images/heap.png)

---

## What is an event table

- id: sudheerj-js-398
- tags: javascript, what-is-an-event-table
- level: junior

Event Table is a data structure that stores and keeps track of all the events which will be executed asynchronously like after some time interval or after the resolution of some API requests. i.e Whenever you call a setTimeout function or invoke async operation, it is added to the Event Table.
 It doesn't not execute functions on it’s own. The main purpose of the event table is to keep track of events and send them to the Event Queue as shown in the below diagram.

 ![Screenshot](images/event-table.png)

---

## What is a microTask queue

- id: sudheerj-js-399
- tags: javascript, what-is-a-microtask-queue
- level: senior

Microtask Queue is the new queue where all the tasks initiated by promise objects get processed before the callback queue.
 The microtasks queue are processed before the next rendering and painting jobs. But if these microtasks are running for a long time then it leads to visual degradation.

---

## What is the difference between shim and polyfill

- id: sudheerj-js-400
- tags: javascript, what-is-the-difference-between-shim-and-
- level: senior

A shim is a library that brings a new API to an older environment, using only the means of that environment. It isn't necessarily restricted to a web application. For example, es5-shim.js is used to emulate ES5 features on older browsers (mainly pre IE9).
 Whereas polyfill is a piece of code (or plugin) that provides the technology that you, the developer, expect the browser to provide natively.
 In a simple sentence, a polyfill is a shim for a browser API.

---

## How do you detect primitive or non primitive value type

- id: sudheerj-js-401
- tags: javascript, how-do-you-detect-primitive-or-non-primi
- level: middle

In JavaScript, primitive types include boolean, string, number, BigInt, null, Symbol and undefined. Whereas non-primitive types include the Objects. But you can easily identify them with the below function,

     ```javascript
     var myPrimitive = 30;
     var myNonPrimitive = {};
     function isPrimitive(val) {
       return Object(val) !== val;
     }

     isPrimitive(myPrimitive);
     isPrimitive(myNonPrimitive);
     ```

 If the value is a primitive data type, the Object constructor creates a new wrapper object for the value. But If the value is a non-primitive data type (an object), the Object constructor will give the same object.

---

## What is babel

- id: sudheerj-js-402
- tags: javascript, what-is-babel
- level: junior

Babel is a JavaScript transpiler to convert ECMAScript 2015+ code into a backwards compatible version of JavaScript in current and older browsers or environments. Some of the main features are listed below,

 1. Transform syntax
 2. Polyfill features that are missing in your target environment (using @babel/polyfill)
 3. Source code transformations (or codemods)

---

## Is Node.js completely single threaded

- id: sudheerj-js-403
- tags: javascript, is-node-js-completely-single-threaded
- level: middle

Node is a single thread, but some of the functions included in the Node.js standard library(e.g, fs module functions) are not single threaded. i.e, Their logic runs outside of the Node.js single thread to improve the speed and performance of a program.

---

## What are the common use cases of observables

- id: sudheerj-js-404
- tags: javascript, what-are-the-common-use-cases-of-observa
- level: senior

Some of the most common use cases of observables are web sockets with push notifications, user input changes, repeating intervals, etc

---

## What is RxJS

- id: sudheerj-js-405
- tags: javascript, what-is-rxjs
- level: senior

RxJS (Reactive Extensions for JavaScript) is a library for implementing reactive programming using observables that makes it easier to compose asynchronous or callback-based code. It also provides utility functions for creating and working with observables.

---

## What is the difference between Function constructor and function declaration

- id: sudheerj-js-406
- tags: javascript, what-is-the-difference-between-function-
- level: junior

The functions which are created with `Function constructor` do not create closures to their creation contexts but they are always created in the global scope. i.e, the function can access its own local variables and global scope variables only. Whereas function declarations can access outer function variables(closures) too.

 Let's see this difference with an example,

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

## What is a Short circuit condition

- id: sudheerj-js-407
- tags: javascript, what-is-a-short-circuit-condition
- level: junior

Short circuit conditions are meant for condensed way of writing simple if statements. Let's demonstrate the scenario using an example. If you would like to login to a portal with an authentication condition, the expression would be as below,

     ```javascript
     if (authenticate) {
       loginToPorta();
     }
     ```

 Since the javascript logical operators evaluated from left to right, the above expression can be simplified using && logical operator

     ```javascript
     authenticate && loginToPorta();
     ```

---

## What is the easiest way to resize an array

- id: sudheerj-js-408
- tags: javascript, what-is-the-easiest-way-to-resize-an-arr
- level: junior

The length property of an array is useful to resize or empty an array quickly. Let's apply length property on number array to resize the number of elements from 5 to 2,

     ```javascript
     var array = [1, 2, 3, 4, 5];
     console.log(array.length); // 5

     array.length = 2;
     console.log(array.length); // 2
     console.log(array); // [1,2]
     ```

 and the array can be emptied too

     ```javascript
     var array = [1, 2, 3, 4, 5];
     array.length = 0;
     console.log(array.length); // 0
     console.log(array); // []
     ```

---

## What is an observable

- id: sudheerj-js-409
- tags: javascript, what-is-an-observable
- level: senior

An Observable is basically a function that can return a stream of values either synchronously or asynchronously to an observer over time. The consumer can get the value by calling `subscribe()` method.
 Let's look at a simple example of an Observable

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

 **Note:** Observables are not part of the JavaScript language yet but they are being proposed to be added to the language

---

## What is the difference between function and class declarations

- id: sudheerj-js-410
- tags: javascript, what-is-the-difference-between-function-
- level: junior

The main difference between function declarations and class declarations is `hoisting`. The function declarations are hoisted but not class declarations.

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

## What is an async function

- id: sudheerj-js-411
- tags: javascript, what-is-an-async-function
- level: junior

An async function is a function declared with the `async` keyword which enables asynchronous, promise-based behavior to be written in a cleaner style by avoiding promise chains. These functions can contain zero or more `await` expressions.

 Let's take a below async function example,

     ```javascript
     async function logger() {
       let data = await fetch("http://someapi.com/users"); // pause until fetch returns
       console.log(data);
     }
     logger();
     ```

 It is basically syntax sugar over ES2015 promises and generators.

---

## How do you prevent promises swallowing errors

- id: sudheerj-js-412
- tags: javascript, how-do-you-prevent-promises-swallowing-e
- level: junior

While using asynchronous code, JavaScript’s ES6 promises can make your life a lot easier without having callback pyramids and error handling on every second line. But Promises have some pitfalls and the biggest one is swallowing errors by default.

 Let's say you expect to print an error to the console for all the below cases,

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

 But there are many modern JavaScript environments that won't print any errors. You can fix this problem in different ways,

 1. **Add catch block at the end of each chain:** You can add catch block to the end of each of your promise chains

        ```javascript
        Promise.resolve("promised value")
          .then(function () {
            throw new Error("error");
          })
          .catch(function (error) {
            console.error(error.stack);
          });
        ```

 But it is quite difficult to type for each promise chain and verbose too.

 2. **Add done method:** You can replace first solution's then and catch blocks with done method

        ```javascript
        Promise.resolve("promised value").done(function () {
          throw new Error("error");
        });
        ```

 Let's say you want to fetch data using HTTP and later perform processing on the resulting data asynchronously. You can write `done` block as below,

        ```javascript
        getDataFromHttp()
          .then(function (result) {
            return processDataAsync(result);
          })
          .done(function (processed) {
            displayData(processed);
          });
        ```

 In future, if the processing library API changed to synchronous then you can remove `done` block as below,

        ```javascript
        getDataFromHttp().then(function (result) {
          return displayData(processDataAsync(result));
        });
        ```

 and then you forgot to add `done` block to `then` block leads to silent errors.

 3. **Extend ES6 Promises by Bluebird:**
 Bluebird extends the ES6 Promises API to avoid the issue in the second solution. This library has a “default” onRejection handler which will print all errors from rejected Promises to stderr. After installation, you can process unhandled rejections

        ```javascript
        Promise.onPossiblyUnhandledRejection(function (error) {
          throw error;
        });
        ```

 and discard a rejection, just handle it with an empty catch

        ```javascript
        Promise.reject("error value").catch(function () {});
        ```

---

## What is deno

- id: sudheerj-js-413
- tags: javascript, what-is-deno
- level: junior

Deno is a simple, modern and secure runtime for JavaScript and TypeScript that uses V8 JavaScript engine and the Rust programming language. It solves the inherent problems of Node.Js and has been officially released in May 2018. Unlike Node.JS, by default Deno executes the code in a sandbox, which means that runtime has no access to below areas:

 1. The file system
 2. The network
 3. Execution of other scripts
 4. The environment variables

---

## How do you make an object iterable in javascript

- id: sudheerj-js-414
- tags: javascript, how-do-you-make-an-object-iterable-in-ja
- level: middle

By default, plain objects are not iterable. But you can make the object iterable by defining a `Symbol.iterator` property on it.

 Let's demonstrate this with an example,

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

 The above process can be simplified using a generator function,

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

## What is a Proper Tail Call

- id: sudheerj-js-415
- tags: javascript, what-is-a-proper-tail-call
- level: senior

First, we should know about tail call before talking about "Proper Tail Call". A tail call is a subroutine or function call performed as the final action of a calling function. Whereas **Proper tail call(PTC)** is a technique where the program or code will not create additional stack frames for a recursion when the function call is a tail call.

 For example, the below classic or head recursion of factorial function relies on stack for each step. Each step need to be processed upto `n * factorial(n - 1)`

     ```javascript
     function factorial(n) {
       if (n === 0) {
         return 1;
       }
       return n * factorial(n - 1);
     }
     console.log(factorial(5)); //120
     ```

 But if you use Tail recursion functions, they keep passing all the necessary data it needs down the recursion without relying on the stack.

     ```javascript
     function factorial(n, acc = 1) {
       if (n === 0) {
         return acc;
       }
       return factorial(n - 1, n * acc);
     }
     console.log(factorial(5)); //120
     ```

 The above pattern returns the same output as the first one. But the accumulator keeps track of total as an argument without using stack memory on recursive calls.

---

## How do you check an object is a promise or not

- id: sudheerj-js-416
- tags: javascript, how-do-you-check-an-object-is-a-promise-
- level: junior

If you don't know if a value is a promise or not, wrapping the value as `Promise.resolve(value)` which returns a promise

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

 Another way is to check for `.then()` handler type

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

## How to detect if a function is called as constructor

- id: sudheerj-js-417
- tags: javascript, how-to-detect-if-a-function-is-called-as
- level: middle

You can use `new.target` pseudo-property to detect whether a function was called as a constructor(using the new operator) or as a regular function call.

 1. If a constructor or function invoked using the new operator, new.target returns a reference to the constructor or function.
 2. For function calls, new.target is undefined.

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

## What are the differences between arguments object and rest parameter

- id: sudheerj-js-418
- tags: javascript, what-are-the-differences-between-argumen
- level: junior

There are three main differences between arguments object and rest parameters

 1. The arguments object is an array-like but not an array. Whereas the rest parameters are array instances.
 2. The arguments object does not support methods such as sort, map, forEach, or pop. Whereas these methods can be used in rest parameters.
 3. The rest parameters are only the ones that haven’t been given a separate name, while the arguments object contains all arguments passed to the function

---

## What are the differences between spread operator and rest parameter

- id: sudheerj-js-419
- tags: javascript, what-are-the-differences-between-spread-
- level: junior

Rest parameter collects all remaining elements into an array. Whereas Spread operator allows iterables( arrays / objects / strings ) to be expanded into single arguments/elements. i.e, Rest parameter is opposite to the spread operator.

---

## What are the different kinds of generators

- id: sudheerj-js-420
- tags: javascript, what-are-the-different-kinds-of-generato
- level: junior

There are five kinds of generators,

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

 4. **Generator method definitions in class:**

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

 5. **Generator as a computed property:**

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

## What are the built-in iterables

- id: sudheerj-js-421
- tags: javascript, what-are-the-built-in-iterables
- level: junior

Below are the list of built-in iterables in javascript,

 1. Arrays and TypedArrays
 2. Strings: Iterate over each character or Unicode code-points
 3. Maps: iterate over its key-value pairs
 4. Sets: iterates over their elements
 5. arguments: An array-like special variable in functions
 6. DOM collection such as NodeList

---

## What are the differences between for...of and for...in statements

- id: sudheerj-js-422
- tags: javascript, what-are-the-differences-between-for-of-
- level: junior

Both for...in and for...of statements iterate over js data structures. The only difference is over what they iterate:

 1. for..in iterates over all enumerable property keys of an object
 2. for..of iterates over the values of an iterable object.

 Let's explain this difference with an example,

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

 Since for..in loop iterates over the keys of the object, the first loop logs 0, 1, 2 and newProp while iterating over the array object. The for..of loop iterates over the values of a arr data structure and logs a, b, c in the console.

---

## How do you define instance and non-instance properties

- id: sudheerj-js-423
- tags: javascript, how-do-you-define-instance-and-non-insta
- level: senior

The Instance properties must be defined inside of class methods. For example, name and age properties defined inside constructor as below,

     ```javascript
     class Person {
       constructor(name, age) {
         this.name = name;
         this.age = age;
       }
     }
     ```

 But Static(class) and prototype data properties must be defined outside of the ClassBody declaration. Let's assign the age value for Person class as below,

     ```javascript
     Person.staticAge = 30;
     Person.prototype.prototypeAge = 40;
     ```

---

## What is the difference between isNaN and Number.isNaN?

- id: sudheerj-js-424
- tags: javascript, what-is-the-difference-between-isnan-and
- level: junior

1. **isNaN**: The global function `isNaN` converts the argument to a Number and returns true if the resulting value is NaN.
 2. **Number.isNaN**: This method does not convert the argument. But it returns true when the type is a Number and value is NaN.

 Let's see the difference with an example,

     ```javascript
     isNaN(‘hello’);   // true
     Number.isNaN('hello'); // false
     ```

---

## How to invoke an IIFE without any extra brackets?

- id: sudheerj-js-425
- tags: javascript, how-to-invoke-an-iife-without-any-extra-
- level: junior

Immediately Invoked Function Expressions(IIFE) requires a pair of parenthesis to wrap the function which contains set of statements.

     ```js
     (function (dt) {
       console.log(dt.toLocaleTimeString());
     })(new Date());
     ```

 Since both IIFE and void operator discard the result of an expression, you can avoid the extra brackets using `void operator` for IIFE as below,

     ```js
     void (function (dt) {
       console.log(dt.toLocaleTimeString());
     })(new Date());
     ```

---

## Is that possible to use expressions in switch cases?

- id: sudheerj-js-426
- tags: javascript, is-that-possible-to-use-expressions-in-s
- level: senior

You might have seen expressions used in switch condition but it is also possible to use for switch cases by assigning true value for the switch condition. Let's see the weather condition based on temperature as an example,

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

## What is the easiest way to ignore promise errors?

- id: sudheerj-js-427
- tags: javascript, what-is-the-easiest-way-to-ignore-promis
- level: junior

The easiest and safest way to ignore promise errors is void that error. This approach is ESLint friendly too.

     ```js
     await promise.catch((e) => void e);
     ```

---

## How do style the console output using CSS?

- id: sudheerj-js-428
- tags: javascript, how-do-style-the-console-output-using-cs
- level: senior

You can add CSS styling to the console output using the CSS format content specifier %c. The console string message can be appended after the specifier and CSS style in another argument. Let's print the red color text using console.log and CSS specifier as below,

     ```js
     console.log("%cThis is a red text", "color:red");
     ```

 It is also possible to add more styles for the content. For example, the font-size can be modified for the above text

     ```js
     console.log(
       "%cThis is a red text with bigger font",
       "color:red; font-size:20px"
     );
     ```

---

## What is nullish coalescing operator (??)?

- id: sudheerj-js-429
- tags: javascript, what-is-nullish-coalescing-operator
- level: junior

It is a logical operator that returns its right-hand side operand when its left-hand side operand is null or undefined, and otherwise returns its left-hand side operand. This can be contrasted with the logical OR (||) operator, which returns the right-hand side operand if the left operand is any falsy value, not only null or undefined.

     ```js
     console.log(null ?? true); // true
     console.log(false ?? true); // false
     console.log(undefined ?? true); // true
     ```

---

## How do you group and nest console output?

- id: sudheerj-js-430
- tags: javascript, how-do-you-group-and-nest-console-output
- level: senior

The `console.group()` can be used to group related log messages to be able to easily read the logs and use console.groupEnd()to close the group. Along with this, you can also nest groups which allows to output message in hierarchical manner.

 For example, if you’re logging a user’s details:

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

 You can also use `console.groupCollapsed()` instead of `console.group()` if you want the groups to be collapsed by default.

---

## What is the difference between dense and sparse arrays?

- id: sudheerj-js-431
- tags: javascript, what-is-the-difference-between-dense-and
- level: junior

An array contains items at each index starting from first(0) to last(array.length - 1) is called as Dense array. Whereas if at least one item is missing at any index, the array is called as sparse.

 Let's see the below two kind of arrays,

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

## What are the different ways to create sparse arrays?

- id: sudheerj-js-432
- tags: javascript, what-are-the-different-ways-to-create-sp
- level: junior

There are 4 different ways to create sparse arrays in JavaScript

 1. **Array literal:** Omit a value when using the array literal
        ```js
        const justiceLeague = ["Superman", "Aquaman", , "Batman"];
        console.log(justiceLeague); // ['Superman', 'Aquaman', empty ,'Batman']
        ```
 2. **Array() constructor:** Invoking Array(length) or new Array(length)
        ```js
        const array = Array(3);
        console.log(array); // [empty, empty ,empty]
        ```
 3. **Delete operator:** Using delete array[index] operator on the array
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

## What is the difference between setTimeout, setImmediate and process.nextTick?

- id: sudheerj-js-433
- tags: javascript, what-is-the-difference-between-settimeou
- level: junior

1. **Set Timeout:** setTimeout() is to schedule execution of a one-time callback after delay milliseconds.
 2. **Set Immediate:** The setImmediate function is used to execute a function right after the current event loop finishes.
 3. **Process NextTick:** If process.nextTick() is called in a given phase, all the callbacks passed to process.nextTick() will be resolved before the event loop continues. This will block the event loop and create I/O Starvation if process.nextTick() is called recursively.

---

## How do you reverse an array without modifying original array?

- id: sudheerj-js-434
- tags: javascript, how-do-you-reverse-an-array-without-modi
- level: senior

The `reverse()` method reverses the order of the elements in an array but it mutates the original array. Let's take a simple example to demonistrate this case,

     ```javascript
     const originalArray = [1, 2, 3, 4, 5];
     const newArray = originalArray.reverse();

     console.log(newArray); // [ 5, 4, 3, 2, 1]
     console.log(originalArray); // [ 5, 4, 3, 2, 1]
     ```

 There are few solutions that won't mutate the original array. Let's take a look.

 1. **Using slice and reverse methods:**
 In this case, just invoke the `slice()` method on the array to create a shallow copy followed by `reverse()` method call on the copy.

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = originalArray.slice().reverse(); //Slice an array gives a new copy

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

 2. **Using spread and reverse methods:**
 In this case, let's use the spread syntax (...) to create a copy of the array followed by `reverse()` method call on the copy.

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = [...originalArray].reverse();

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

 3. **Using reduce and spread methods:**
 Here execute a reducer function on an array elements and append the accumulated array on right side using spread syntax

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = originalArray.reduce((accumulator, value) => {
          return [value, ...accumulator];
        }, []);

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

 4. **Using reduceRight and spread methods:**
 Here execute a right reducer function(i.e. opposite direction of reduce method) on an array elements and append the accumulated array on left side using spread syntax

        ```javascript
        const originalArray = [1, 2, 3, 4, 5];
        const newArray = originalArray.reduceRight((accumulator, value) => {
          return [...accumulator, value];
        }, []);

        console.log(originalArray); // [1, 2, 3, 4, 5]
        console.log(newArray); // [ 5, 4, 3, 2, 1]
        ```

 5. **Using reduceRight and push methods:**
 Here execute a right reducer function(i.e. opposite direction of reduce method) on an array elements and push the iterated value to the accumulator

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

## How do you create custom HTML element?

- id: sudheerj-js-435
- tags: javascript, how-do-you-create-custom-html-element
- level: senior

The creation of custom HTML elements involves two main steps,

 1. **Define your custom HTML element:** First you need to define some custom class by extending HTMLElement class.
 After that define your component properties (styles,text etc) using `connectedCallback` method.
 **Note:** The browser exposes a function called `customElements.define` inorder to reuse the element.
        ```javascript
        class CustomElement extends HTMLElement {
          connectedCallback() {
            this.innerHTML = "This is a custom element";
          }
        }
        customElements.define("custom-element", CustomElement);
        ```
 2. **Use custom element just like other HTML element:** Declare your custom element as a HTML tag.

     ```javascript
        <body>
             <custom-element>
        </body>
     ```

---

## What is global execution context?

- id: sudheerj-js-436
- tags: javascript, what-is-global-execution-context
- level: junior

The global execution context is the default or first execution context that is created by the JavaScript engine before any code is executed(i.e, when the file first loads in the browser). All the global code that is not inside a function or object will be executed inside this global execution context. Since JS engine is single threaded there will be only one global environment and there will be only one global execution context.

 For example, the below code other than code inside any function or object is executed inside the global execution context.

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

## What is function execution context?

- id: sudheerj-js-437
- tags: javascript, what-is-function-execution-context
- level: junior

Whenever a function is invoked, the JavaScript engine creates a different type of Execution Context known as a Function Execution Context (FEC) within the Global Execution Context (GEC) to evaluate and execute the code within that function.

---

## What is debouncing?

- id: sudheerj-js-438
- tags: javascript, what-is-debouncing
- level: junior

Debouncing is a programming technique used to limit how often a function is executed. Specifically, it ensures that a function is only triggered after a certain amount of time has passed since it was last invoked. This prevents unnecessary or excessive function calls, which can help optimize performance and reduce unnecessary CPU usage or API requests.

 For example, when a user types in a search box, you typically want to wait until they’ve finished typing before fetching suggestions. Without debouncing, an API call would be triggered on every keystroke, potentially causing performance issues. With debouncing, the function call is postponed until the user stops typing for a specified period (e.g., 300ms). If the user types again before this time elapses, the timer resets.

 **Typical use cases for debouncing include:**

 * Search box suggestions (wait until typing pauses before fetching results)
 * Auto-saving text fields (save only after the user stops typing)
 * Preventing double-clicks on buttons
 * Handling window resize or scroll events efficiently

 **Example Debounce Function:**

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

 **Usage Example:**

 JavaScript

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

 **How it works:** 
 When `processChange` is invoked (e.g., by typing or clicking), any pending execution is canceled, and the function is scheduled to run after the specified delay. If another event occurs before the delay is up, the timer resets, and the function will only run after events have stopped for the delay duration.

 Debouncing is an essential tool for improving user experience and application performance, especially when dealing with events that can fire rapidly and repeatedly.

---

## What is throttling?

- id: sudheerj-js-439
- tags: javascript, what-is-throttling
- level: junior

Throttling is a programming technique used to control the rate at which a function is executed. When an event is triggered continuously—such as during window resizing, scrolling, or mouse movement—throttling ensures that the associated event handler is not called more often than a specified interval. This helps improve performance by reducing the number of expensive function calls and preventing performance bottlenecks.

 **Common use cases:**

 * Window resize events
 * Scroll events
 * Mouse movement or drag events
 * API rate limiting

 **How does throttling work?** 
 Throttling will execute the function at most once every specified time interval, ignoring additional calls until the interval has passed.

 **Example: Throttle Implementation and Usage**

 JavaScript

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

## What is optional chaining?

- id: sudheerj-js-440
- tags: javascript, what-is-optional-chaining
- level: junior

According to MDN official docs, the optional chaining operator (?.) permits reading the value of a property located deep within a chain of connected objects without having to expressly validate that each reference in the chain is valid.

 The ?. operator is like the . chaining operator, except that instead of causing an error if a reference is nullish (null or undefined), the expression short-circuits with a return value of undefined. When used with function calls, it returns undefined if the given function does not exist.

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

## What is an environment record?

- id: sudheerj-js-441
- tags: javascript, what-is-an-environment-record
- level: junior

According to ECMAScript specification 262 (9.1):

 > [Environment Record](https://262.ecma-international.org/12.0/#sec-environment-records) is a specification type used to define the association of Identifiers to specific variables and functions, based upon the lexical nesting structure of ECMAScript code.

 Usually an Environment Record is associated with some specific syntactic structure of ECMAScript code such as a FunctionDeclaration, a BlockStatement, or a Catch clause of a TryStatement.

 Each time such code is evaluated, a new Environment Record is created to record the identifier bindings that are created by that code.

---

## How to verify if a variable is an array?

- id: sudheerj-js-442
- tags: javascript, how-to-verify-if-a-variable-is-an-array
- level: senior

It is possible to check if a variable is an array instance using 3 different ways,

 1. Array.isArray() method:

 The `Array.isArray(value)` utility function is used to determine whether value is an array or not. This function returns a true boolean value if the variable is an array and a false value if it is not.

        ```javascript
        const numbers = [1, 2, 3];
        const user = { name: "John" };
        Array.isArray(numbers); // true
        Array.isArray(user); //false
        ```

 2. instanceof operator:

 The instanceof operator is used to check the type of an array at run time. It returns true if the type of a variable is an Array other false for other type.

        ```javascript
        const numbers = [1, 2, 3];
        const user = { name: "John" };
        console.log(numbers instanceof Array); // true
        console.log(user instanceof Array); // false
        ```

 3. Checking constructor type:

 The constructor property of the variable is used to determine whether the variable Array type or not.

        ```javascript
        const numbers = [1, 2, 3];
        const user = { name: "John" };
        console.log(numbers.constructor === Array); // true
        console.log(user.constructor === Array); // false
        ```

---

## What is pass by value and pass by reference?

- id: sudheerj-js-443
- tags: javascript, what-is-pass-by-value-and-pass-by-refere
- level: junior

Pass-by-value creates a new space in memory and makes a copy of a value. Primitives such as string, number, boolean etc will actually create a new copy. Hence, updating one value doesn't impact the other value. i.e, The values are independent of each other.

     ```javascript
     let a = 5;
     let b = a;

     b++;
     console.log(a, b); //5, 6
     ```

 In the above code snippet, the value of `a` is assigned to `b` and the variable `b` has been incremented. Since there is a new space created for variable `b`, any update on this variable doesn't impact the variable `a`.

 Pass by reference doesn't create a new space in memory but the new variable adopts a memory address of an initial variable. Non-primitives such as objects, arrays and functions gets the reference of the initiable variable. i.e, updating one value will impact the other variable.

     ```javascript
     let user1 = {
       name: "John",
       age: 27,
     };
     let user2 = user1;
     user2.age = 30;

     console.log(user1.age, user2.age); // 30, 30
     ```

 In the above code snippet, updating the `age` property of one object will impact the other property due to the same reference.

---

## What are the differences between primitives and non-primitives?

- id: sudheerj-js-444
- tags: javascript, what-are-the-differences-between-primiti
- level: junior

JavaScript language has both primitives and non-primitives but there are few differences between them as below,

 | Primitives | Non-primitives |
 | -------------------------- | -------------------- |
 | These types are predefined | Created by developer |
 | These are immutable | Mutable |
 | Compare by value | Compare by reference |
 | Stored in Stack | Stored in heap |
 | Contain certain value | Can contain NULL too |

---

## How do you create your own bind method using either call or apply method?

- id: sudheerj-js-445
- tags: javascript, how-do-you-create-your-own-bind-method-u
- level: senior

The custom bind function needs to be created on Function prototype inorder to use it as other builtin functions. This custom function should return a function similar to original bind method and the implementation of inner function needs to use apply method call.

 The function which is going to bind using custom `myOwnBind` method act as the attached function(`boundTargetFunction`) and argument as the object for `apply` method call.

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

## What are the differences between pure and impure functions?

- id: sudheerj-js-446
- tags: javascript, what-are-the-differences-between-pure-an
- level: junior

Some of the major differences between pure and impure function are as below,

| Pure function | Impure function |
| ----------------------------------- | ---------------------------------------------------------------------- |
| It has no side effects | It causes side effects |
| It is always return the same result | It returns different result on each call |
| Easy to read and debug | Difficult to read and debug because they are affected by external code |

---

## What is referential transparency?

- id: sudheerj-js-447
- tags: javascript, what-is-referential-transparency
- level: junior

An expression in javascript that can be replaced by its value without affecting the behaviour of the program is called referential transparency. Pure functions are referentially transparent.

```
const add = (x, y) => x + y;
const multiplyBy2 = (x) => x * 2;

//Now add (2, 3) can be replaced by 5.

multiplyBy2(add(2, 3));
```

---

## What are the possible side-effects in javascript?

- id: sudheerj-js-448
- tags: javascript, what-are-the-possible-side-effects-in-ja
- level: junior

A side effect is the modification of the state through the invocation of a function or expression. These side effects make our function impure by default. Below are some side effects which make function impure,

- Making an HTTP request. Asynchronous functions such as fetch and promise are impure.
- DOM manipulations
- Mutating the input data
- Printing to a screen or console: For example, console.log() and alert()
- Fetching the current time
- Math.random() calls: Modifies the internal state of Math object

---

## What are compose and pipe functions?

- id: sudheerj-js-449
- tags: javascript, what-are-compose-and-pipe-functions
- level: junior

The "compose" and "pipe" are two techniques commonly used in functional programming to simplify complex operations and make code more readable. They are not native to JavaScript and higher-order functions. the `compose()` applies right to left any number of functions to the output of the previous function.

---

## What is module pattern?

- id: sudheerj-js-450
- tags: javascript, what-is-module-pattern
- level: junior

Module pattern is a designed pattern used to wrap a set of variables and functions together in a single scope returned as an object. JavaScript doesn't have access specifiers similar to other languages(Java, Python, etc) to provide private scope. It uses IIFE (Immediately invoked function expression) to allow for private scopes. i.e., a closure that protect variables and methods.

 The module pattern looks like below,

     ```javascript
     (function () {
       // Private variables or functions goes here.

       return {
         // Return public variables or functions here.
       };
     })();
     ```

 Let's see an example of a module pattern for an employee with private and public access,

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

 **Note:** It mimic the concepts of classes with private variables and methods.

---

## What is Function Composition?

- id: sudheerj-js-451
- tags: javascript, what-is-function-composition
- level: junior

It is an approach where the result of one function is passed on to the next function, which is passed to another until the final function is executed for the final result.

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

## How to use await outside of async function prior to ES2022?

- id: sudheerj-js-452
- tags: javascript, how-to-use-await-outside-of-async-functi
- level: senior

Prior to ES2022, if you attempted to use an await outside of an async function resulted in a SyntaxError.

     ```javascript
     await Promise.resolve(console.log("Hello await")); // SyntaxError: await is only valid in async function
     ```

 But you can fix this issue with an alternative IIFE (Immediately Invoked Function Expression) to get access to the feature.

     ```javascript
     (async function () {
       await Promise.resolve(console.log("Hello await")); // Hello await
     })();
     ```

 In ES2022, you can write top-level await without writing any hacks.

     ```javascript
     await Promise.resolve(console.log("Hello await")); //Hello await
     ```

---

## What is the purpose of the this keyword in JavaScript?

- id: sudheerj-js-453
- tags: javascript, what-is-the-purpose-of-the-this-keyword-
- level: junior

The `this` keyword in JavaScript refers to **the object that is executing the current function**. Its value is determined by **how a function is called**, not where it is defined. `this` is essential for writing object-oriented and event-driven code, as it allows methods to interact with the data of the object they belong to.

 **Example 1: this in a Global Context**

  ```javascript
  console.log(this);
  ```

 - In a global context, this refers to the global object (e.g., window in a browser).

 **Example 2: this in a Function**

  ```javascript
  function displayThis() {
    console.log(this);
  }

  displayThis();
  ```

 - In a regular function, this refers to the global object(window in browser and global in nodejs) for non-strict mode. In strict mode, it's value is undefined.

 **Example 3: this in a Method**

  ```javascript
  const person = {
    name: "John",
    greet: function () {
      console.log("Hello, " + this.name);
    },
  };

  person.greet();
  ```

 - In a method, this refers to the object that owns the method (person in the case).

 **Example 4: this in an Event Handler**

  ```javascript
   document.getElementById("myButton").addEventListener("click", function () {
            console.log(this);
   });
  ```

 - In an event handler, this refers to the element that triggered the event (the button in this case).

 **Example 5: `this` with Arrow Functions**

  ```javascript
        const obj = {
          age: 42,
          regular: function() { console.log(this.age); },
          arrow: () => { console.log(this.age); }
        };
        obj.regular(); // 42 (this refers to obj)
        obj.arrow();   // undefined (this refers to the outer scope, not obj)
  ```
 - Arrow functions do not have their own `this` binding; they inherit it from their surrounding (lexical) context.

 **Example 6: this in Constructor Functions / Classes**
 
  ```javascript
    function Person(name) {
      this.name = name;
    }
    
    const p1 = new Person('Sudheer');
    console.log(p1.name); // Sudheer
  ```
 - When used with new, this refers to the newly created object.

---

## What are the uses of closures?

- id: sudheerj-js-454
- tags: javascript, what-are-the-uses-of-closures
- level: junior

Closures are a powerful feature in programming languages like JavaScript. They allow functions to retain access to variables from their containing (enclosing) scope even after the outer function has finished executing. This means that a function defined within another function can access variables from the outer function, even if the outer function has already returned.
 Here are some common use cases of closures:

- Data Privacy: Closures can be used to create private variables and methods. By defining variables within a function's scope and returning inner functions that have access to those variables, you can create a form of encapsulation, limiting access to certain data or functionality.

- Function Factories: Closures are often used to create functions with pre-set parameters. This is useful when you need to create multiple functions with similar behavior but different configurations.

- Callback Functions: Closures are frequently used in asynchronous programming, such as handling event listeners or AJAX requests. The inner function captures variables from the outer scope and can access them when the callback is invoked.

- Memoization: Closures can be used for memoization, a technique to optimize performance by caching the results of expensive function calls. The inner function can remember the results of previous calls and return the cached result if the same input is provided again.

- iterators and Generators: Closures can be used to create iterators and generators, which are essential for working with collections of data in modern JavaScript.

---

## What are the phases of execution context?

- id: sudheerj-js-455
- tags: javascript, what-are-the-phases-of-execution-context
- level: junior

The execution context in JavaScript is a data structure that stores the information necessary for executing a piece of code. It includes the code itself, the values of the variables used in the code, and the scope chain. The scope chain is a list of objects that are used to resolve variable names.

The execution context has two phases:

- Creation phase: In this phase, the JavaScript engine creates the execution context and sets up the script's environment. This includes creating the variable object and the scope chain.
- Execution phase: In this phase, the JavaScript engine executes the code in the execution context. This includes evaluating expressions, assigning values to variables, and calling functions.

The execution context is created when a function is called. The function's code is then executed in the execution context. When the function returns, the execution context is destroyed.

---

## What are the possible reasons for memory leaks?

- id: sudheerj-js-456
- tags: javascript, what-are-the-possible-reasons-for-memory
- level: junior

Memory leaks can lead to poor performance, slow loading times and even crashes in web applications. Some of the common causes of memory leaks are listed below,

 1. The execessive usage of global variables or omitting the `var` keyword in local scope.
 2. Forgetting to clear the timers set up by `setTimeout` or `setInterval`.
 3. Closures retain references to variables from their parent scope, which leads to variables might not garbage collected even they are no longer used.

---

## What are the optimization techniques of V8 engine?

- id: sudheerj-js-457
- tags: javascript, what-are-the-optimization-techniques-of-
- level: junior

V8 engine uses the below optimization techniques.

 1. **Inline expansion:** It is a compiler optimization by replacing the function calls with the corresponding function blocks.
 2. **Copy elision:** This is a compiler optimization method to prevent expensive extra objects from being duplicated or copied.
 3. **Inline caching:** It is a runtime optimization technique where it caches the execution of older tasks those can be lookup while executing the same task in the future.

---

## What are the examples of built-in higher order functions?

- id: sudheerj-js-458
- tags: javascript, what-are-the-examples-of-built-in-higher
- level: junior

There are several built-in higher order functions exists on arrays, strings, DOM and promise methods in javascript. These higher order functions provides significant level of abstraction. The list of functions on these categories are listed below,

 1. **arrays:** map, filter, reduce, sort, forEach, some etc.
 2. **DOM**: The DOM method `element.addEventListener(type, handler)` also accepts the function handler as a second argument.
 3. **Strings:** replace() method.

---

## What are the benefits higher order functions?

- id: sudheerj-js-459
- tags: javascript, what-are-the-benefits-higher-order-funct
- level: junior

The main benefits of higher order functions are:
 1. Abstraction
 2. Reusability
 3. Immutability
 4. Modularity

---

## How do you create polyfills for map, filter and reduce methods?

- id: sudheerj-js-460
- tags: javascript, how-do-you-create-polyfills-for-map-filt
- level: senior

The polyfills for array methods such as map, filter and reduce methods can be created using array prototype.

1. **map:**

 The built-in `Array.map` method syntax will be helpful to write polyfill. The map method takes the callback function as an argument and that callback function can have below three arguments passed into it.

 i. Current value
 ii. Index of current value(optional)
 iii. array(optional)

 The syntax would like below,

    ```js
    let newArray = arr.map(callback(currentValue[, index, arr) {
       // return new array after executing the code
    })
    ```

 Let's build our map polyfill based on the above syntax,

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

 In the above code, custom method name 'myMap' has been used to avoid conflicts with built-in method.

2. **filter:**
 Similar to map method, `Array.filter` method takes callback function as an argument and the callback function can have three agurguments passed into it.

 i. Current value
 ii. Index of current value(optional)
 iii. array(optional)

 The syntax looks like below,

    ```js
    let newArray = arr.filter(callback(currentValue[, index, arr) {
      // return new array whose elements satisfy the callback conditions
    })
    ```

 Let's build our filter polyfill based on the above syntax,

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

 The built-in `Array.reduce` method syntax will be helpful to write our own polyfill. The reduce method takes the callback function as first argument and the initial value as second argument.

 The callback function can have four arguments passed into it.
 i. Accumulator
 ii. Current value
 iii. Index of current value(optional)
 iv. array(optional)

 The syntax would like below,

        ```js
        arr.reduce(callback((acc, curr, i, arr) => {}), initValue);
        ```
 Let's build our reduce polyfill based on the above syntax,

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

## What is the difference between map and forEach functions?

- id: sudheerj-js-461
- tags: javascript, what-is-the-difference-between-map-and-f
- level: junior

Both map and forEach functions are used to iterate over an arrays but there are some differences in their functionality.

 1. **Returning values:** The `map` method returns a new array with transformed elements whereas `forEach` method returns `undefined` even though both of them are doing the same job.

    ```javascript
      const arr = [1, 2, 3, 4, 5];
      arr.map(x => x * x); // [1, 4, 9, 16, 25]
      arr.forEach(x => x * x); //

      The `forEach()` method in JavaScript always returns undefined. This is because forEach() is used to iterate over arrays and perform side effects on each element, rather than returning a `new array or transforming the original array`
    ```

 2. **Chaining methods:** The `map` method is chainable. i.e, It can be attached with `reduce`, `filter`, `sort` and other methods as well. Whereas `forEach` cannot be attached with any other methods because it returns `undefined` value.

    ```javascript
    const arr = [1, 2, 3, 4, 5];
    arr.map((x) => x * x).reduce((total, cur) => total + cur); // 55
    arr.forEach((x) => x * x).reduce((total, cur) => total + cur); //Uncaught TypeError: Cannot read properties of undefine(reading 'reduce')
    ```

 3. **Mutation:** The `map` method doesn't mutate the original array by returning new array. Whereas `forEach` method also doesn't mutate the original array but it's callback is allowed to mutate the original array.

 **Note:** Both these methods existed since ES5 onwards.

---

## Give an example of statements affected by automatic semicolon insertion?

- id: sudheerj-js-462
- tags: javascript, give-an-example-of-statements-affected-b
- level: senior

The javascript parser will automatically add a semicolon while parsing the source code. For example, the below common statements affected by Automatic Semicolon Insertion(ASI).

 1. An empty statement
 2. var statement
 3. An expression statement
 4. do-while statement
 5. continue statement
 6. break statement
 7. return statement
 8. throw statement

---

## What are the event phases of a browser?

- id: sudheerj-js-463
- tags: javascript, what-are-the-event-phases-of-a-browser
- level: junior

There are 3 phases in the lifecycle of an event propagation in JavaScript,

 1. **Capturing phase:** This phase goes down gradually from the top of the DOM tree to the target element when a nested element clicked. Before the click event reaching the final destination element, the click event of each parent's element must be triggered.

 2. **Target phase:** This is the phase where the event originally occurred reached the target element .

 3. **Bubbling phase:** This is reverse of the capturing phase. In this pase, the event bubbles up from the target element through it's parent element, an ancestor and goes all the way to the global window object.

 The pictorial representation of these 3 event phases in DOM looks like below,

 ![Screenshot](images/event-flow.png)

---

## What are the real world use cases of proxy?

- id: sudheerj-js-464
- tags: javascript, what-are-the-real-world-use-cases-of-pro
- level: senior

Proxies are not used in regular day to day JavaScript work but they enabled many exciting programming patterns. Some of the real world use cases are listed below,

 1. Vue3 used proxy concept to implement reactive state
 2. SolidJS implemented reactive stores
 3. Immerjs built upon proxy to track updates to immutable updates
 4. ZenStack improved Prisma ORM for access control layer

---

## What are hidden classes?

- id: sudheerj-js-465
- tags: javascript, what-are-hidden-classes
- level: junior

Since JavaScript is a dynamic programming language, you can add or remove properties and methods from objects on the fly at runtime. This nature of JavaScript increases the dynamic dictionary lookups(because objects implemented as HashTables in memory) for retrieving a property on an object.

 Let's consider the following example to see how the additional properties `age` and `gender` added at runtime.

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

 As a result, this behavior leads to lower JavaScript performance compared to the contiguous buffer method used in non-dynamic languages. The V8 engine provided a solution named **hidden classes** to optimize the access time when retrieving a property on an object. This optimization is achieved by sharing hidden classes among objects created in a similar fashion. These hidden classes are attached to each and every object to track its shape.

 When V8 engine sees the constructor function(e.g, Person) is declared, it creates a hidden class (let's say Class01) without any offsets. Once the first property assignment statement (`this.name = name`) is executed, V8 engine will create a new hidden class (let's say Class02), inheriting all properties from the previous hidden class (Class01), and assign the property to offset 0. This process enables compiler to skip dictionary lookup when you try to retrieve the same property(i.e, name). Instead, V8 will directly point to Class02. The same procedure happens when you add new properties to the object.

 For example, adding `age` and `gender` properties to `Person` constructor leads to transition of hidden classes(Class02 -> Class03 -> Class04). If you create a second object(Person2) based on the same Person object, both Class01 and Class02 hidden classes are going to be shared. However, the hidden classes Class03 and Class04 cannot be shared because second object has been modified with a different order of properties assignment.

 Since both the objects(person1 and person2) do not share the hidden classes, now V8 engine cannot use **Inline Caching** technique for the faster access of properties.

---

## What is inline caching?

- id: sudheerj-js-466
- tags: javascript, what-is-inline-caching
- level: junior

Inline caching is an optimization technique based on the observation that repeated calls to same function tends to occur on same type of objects. The V8 compiler stores a cache of the type of objects that were passed as a parameter in recent method calls. Upon next time when same function is called, compiler can directly search for the type in cache.

Let's consider an example where the compiler stores the shape type in cache for repeated calls in the loop.

```
let shape = { width: 30, height: 20 }; // Compiler store the type in cache as { width: <int>, height: <int>} after repeated calls

function area(obj) {
  //Calculate area
}
for (let i = 0; i < 100; i++) {
  area(shape);
}
```

After few successful calls of the same area method to its same hidden class, V8 engine omits the hidden class lookup and simply adds the offset of the property to the object pointer itself. As a result, it increases the execution speed.

There are mainly 3 types of inline caching possible:

1. Monomorphic: This is a optimized caching technique in which there can be always same type of objects passed.
2. Polymorphic: This ia slightly optimized caching technique in which limited number of different types of objects can be passed.
3. Megamorphic: It is an unoptimized caching in which any number of different objects can be passed.

---

## What are the different ways to execute external scripts?

- id: sudheerj-js-467
- tags: javascript, what-are-the-different-ways-to-execute-e
- level: junior

There are three different ways to execute external scripts,

 1. async: The script is downloaded in parallel to parsing the page, and executed as soon as it is available even before parsing completes. The parsing of the page is going to be interuppted once the script is downloaded completely and then the script is executed. Thereafter, the parsing of the remaining page will continue.

 The syntax for async usage is as shown below,

        ```html
        <script src="demo.js" async></script>
        ```

 2. defer: The script is downloaded in parallel to parsing the page, and executed after the page has finished parsing.

 The syntax for defer usage is as shown below,

        ```html
        <script src="demo.js" defer></script>
        ```

 3. Neither async or defer: The script is downloaded and executed immediately by blocking parsing of the page until the script execution is completed.

 **Note:** You should only use either async or defer attribute if the `src` attribute is present.

---

## What is Lexical Scope?

- id: sudheerj-js-468
- tags: javascript, what-is-lexical-scope
- level: junior

Lexical scope is the ability for a function scope to access variables from the parent scope.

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

## How to detect system dark mode in javascript?

- id: sudheerj-js-469
- tags: javascript, how-to-detect-system-dark-mode-in-javasc
- level: senior

The combination of `Window.matchMedia()` utility method along with media query is used to check if the user has selected a dark color scheme in their operating system settings or not. The CSS media query `prefers-color-scheme` needs to be passed to identify system color theme.

 The following javascript code describes the usage,

     ```javascript
     const hasDarkColorScheme = () =>
       window.matchMedia &&
       window.matchMedia("(prefers-color-scheme: dark)").matches;
     ```

 You can also watch changes to system color scheme using `addEventListener`,

     ```javascript
     window
       .matchMedia("(prefers-color-scheme: dark)")
       .addEventListener("change", (event) => {
         const theme = event.matches ? "dark" : "light";
       });
     ```

 **Note:** The matchMedia method returns **MediaQueryList** object stores information from a media query.

---

## What is the purpose of requestAnimationFrame method?

- id: sudheerj-js-470
- tags: javascript, what-is-the-purpose-of-requestanimationf
- level: junior

The requestAnimationFrame() method in JavaScript is used to schedule a function to be called before the next repaint of the browser window, allowing you to create smooth, efficient animations. It's primarily used for animations and visual updates, making it an essential tool for improving performance when you're animating elements on the web.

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

## What is the difference between substring and substr methods?

- id: sudheerj-js-471
- tags: javascript, what-is-the-difference-between-substring
- level: junior

Both `substring` and `substr` are used to extract parts of a string, but there are subtle differences between the substring() and substr() methods in terms of **syntax** and **behavior**.

 1. `substring(start, end)`
 - **Parameters:**
 - `start`: The index to start extracting (inclusive).
 - `end`: The index to stop extracting (exclusive).
 - **Behavior:**
 - If `start > end`, it **swaps the arguments**.
 - Negative values are treated as `0`.

         ```javascript
          let str = "Hello World";
          console.log(str.substring(0, 5));   // "Hello"
          console.log(str.substring(5, 0));   // "Hello" (swapped)
          console.log(str.substring(-3, 4));  // "Hell" (negative = 0)
         ```
 2. `substr(start, length)` _(Deprecated)_

 - **Parameters:**
 - `start`: The index to start extracting.
 - `length`: The number of characters to extract.
 - **Behavior:**
 - If `start` is negative, it counts from the **end** of the string.
 - If `length` is omitted, it extracts to the end of the string.

         ```javascript
         let str = "Hello World"; console.log(str.substr(0, 5)); // "Hello" 
         console.log(str.substr(-5, 3)); // "Wor" (starts from 'W')`
         ```
 **Note:** substr() is considered a legacy feature in ECMAScript, so it is best to avoid using it if possible.

---

## How to find the number of parameters expected by a function?

- id: sudheerj-js-472
- tags: javascript, how-to-find-the-number-of-parameters-exp
- level: senior

The function's object has a **length** property which tells you how many formal parameters expected by a function. This is a static value defined by the function, not the number of arguments the function is called with(**arguments.length**). The basic usage of length propery is,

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

But there are few important rules which needs to be noted while using length property.

1. **Default values:** Only the parameters which exists before a default value are considered.
   ```javascript
   function sum(a, b = 2, c = 3) {
     return a + b + c;
   }
   console.log(sum.length); // 1
   ```
2. **Rest params:** The rest parameters are excluded with in length property.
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
3. **Destructuring patterns:** Each destructuring pattern counted as a single parameter.

   ```javascript
   function func([a, b], { x, y }) {
     console.log(a + b, x, y);
   }

   console.log(func.length); // 2
   ```

**Note:** The Function constructor is itself a function object and it has a length property of 1.

---

## What is globalThis, and what is the importance of it?

- id: sudheerj-js-473
- tags: javascript, what-is-globalthis-and-what-is-the-impor
- level: senior

Nowadays JavaScript language is used in a wide variety of environments and each environment has its own object model. Due to this fact, there are different ways(syntax) to access the global object.

 1. In web browser, the global object is accessible via `window`, `self`, or `frames`.
 2. In Node environment, you have to use `global`.
 3. In Web workers, the global object is available through `self`.

The `globalThis` property provides a standard way of accessing the global object without writing various code snippet to support multiple environments. For example, the global object retuned from multiple environments as shown below,

```
//1. browser environment
console.log(globalThis); // => Window {...}

//2. node.js environment
console.log(globalThis); // => Object [global] {...}

//3. web worker environment
console.log(globalThis); // => DedicatedWorkerGlobalScope {...}
```

---

## What are the array mutation methods?

- id: sudheerj-js-474
- tags: javascript, what-are-the-array-mutation-methods
- level: junior

JavaScript array methods can be categorized into two groups:
1. Mutating methods: These are the methods that directly modify the original array.
1. Non-mutating methods: These methods return a new array without altering the original one.

There are 9 methods in total that mutate the arrays,

1. **push:** Adds one or more elements to the end of the array and returns the new length.
2. **pop:** Removes the last element from the array and returns that element.
3. **unshift:** Adds one or more elements to the beginning of the array and returns the new length..
4. **shift:** Removes the first element from the array and returns that element.
5. **splice:** Adds or removes elements from the array at a specific index position.
6. **sort:** Sorts the elements of the array in-place based on a given sorting criteria.
7. **reverse:** Reverses the order of elements in the given array.
8. **fill:** Fills all elements of the array with a specific value.
9. **copyWithIn:** Copies a sequence of elements within the array to a specified target index in the same array.

---

## What is module scope in JavaScript?

- id: sudheerj-js-475
- tags: javascript, what-is-module-scope-in-javascript
- level: junior

Module scope is a feature introduced with ES6 (ES2015) modules that creates a scope specific to a module file, isolating variables and functions declared within it from the global scope and other modules. Variables and functions declared in a module are private by default and can only be accessed by other modules if they are explicitly exported.

Key characteristics of module scope:

1. Variables declared in a module are scoped to that module only.
2. Each module has its own top-level scope
3. Variables and functions need to be explicitly exported to be used in other modules
4. The global scope cannot access module variables unless they are explicitly exported and imported
5. Modules are always executed in strict mode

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

Common use cases and benefits:

- Encapsulation of module-specific code
- Prevention of global scope pollution
- Better code organization and maintenance
- Explicit dependency management
- Protection of private implementation details

---

## What are shadowing and illegal shadowing?

- id: sudheerj-js-476
- tags: javascript, what-are-shadowing-and-illegal-shadowing
- level: senior

Both **shadowing** and **illegal shadowing** refer to how variable names can "hide" or override others within nested scopes.

 **Shadowing** occurs when a variable declared within a certain scope (like a function or block) has the same name as a variable declared in an outer scope. The inner variable shadows the outer one — meaning, the inner variable takes precedence in its own scope.

 Let's take an example where the inner `a` inside `func()` shadows the outer variable `a`.

      ```javascript
      let a = 10;

      function func() {
        let a = 20; // Shadows the outer 'a'
        console.log(a); // 20
      }

      func();
      console.log(a); // 10
      ```

 **Illegal shadowing** in JavaScript refers to a syntax error that happens when you try to declare a block-scoped variable (`let` or `const`) with the same name as a variable declared using `var` in the same or an overlapping scope. 

 For example, if you declare both block-scoped variable and function scoped variable using the same name inside a function causes an illegal shadowing.

      ```javascript
      function test() {
        var a = 10;
        let a = 20; // SyntaxError: Identifier 'a' has already been declared
      }
      ```
 
 As an another example, if you declare a variable with `let` or `const` in an outer scope, and then try to redeclare it with `var` inside a nested block, JavaScript throws an error — even though `var` is supposed to be function-scoped. Since the var appears in a block, it ends up trying to overwrite the `let` in the outer scope, which causes a conflict.

      ```javascript
      let a = 10;
      {
        var a = 20; // SyntaxError: Identifier 'a' has already been declared
        console.log(a);
      }
      ```

---

## Why is it important to remove event listeners after use?

- id: sudheerj-js-477
- tags: javascript, why-is-it-important-to-remove-event-list
- level: senior

In JavaScript, you need to be mindful of removing event listeners to avoid memory leaks — especially in long-lived apps like single-page applications (SPAs) or when working with frameworks/libraries. Eventhough JavaScript has automatic garbage collection, memory leaks can still happen if:

 1. A DOM element is removed, but a listener still references it.
 2. A callback (event listener) holds a reference to a large object or closure that can't be cleaned up.
 3. Global objects like window, document etc retain listeners indefinitely unless manually removed.

 So if you add any event listeners to DOM element, it is a good practice to remove it after its usage as shown below,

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

## What is structuredClone and how is it used for deep copying objects?

- id: sudheerj-js-478
- tags: javascript, what-is-structuredclone-and-how-is-it-us
- level: senior

In JavaScript, `structuredClone()` is a built-in method used to create a **deep copy** of a value. It safely clones nested objects, arrays, Maps, Sets, Dates, TypedArrays, and even circular references — without sharing references to the original value. This prevents accidental mutations and makes it useful for state management and data processing.

 For example, the below snippet demonstrates deep cloning of a nested object,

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

## What is the difference between const and Object.freeze

- id: sudheerj-js-479
- tags: javascript, what-is-the-difference-between-const-and
- level: junior

The main difference is that `const` applies to **variables** (bindings), while `Object.freeze()` applies to **values** (objects).

     1. **`const`**: Prevents the reassignment of a variable identifier. It ensures that the variable name always points to the same memory reference. However, if the variable holds an object or array, the *contents* of that object can still be modified.
     2. **`Object.freeze()`**: Prevents the modification of an object's properties. It makes the object immutable (you cannot add, remove, or change properties), but it does not affect the variable assignment itself (unless the variable is also declared with `const`).

     **Example:**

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

## What is Promise.any and when should it be used?

- id: sudheerj-js-480
- tags: javascript, what-is-promise-any-and-when-should-it-b
- level: senior

`Promise.any()` is a Promise combinator method introduced in ES2021 that takes an iterable of promises and returns a single promise that fulfills as soon as any of the input promises fulfills. It resolves with the value of the first promise that successfully resolves.

     **Key Characteristics:**

     1. **First Success Wins**: Returns the value of the first fulfilled promise
     2. **Ignores Rejections**: Continues waiting even if some promises reject
     3. **AggregateError**: Only rejects if all promises reject (with an AggregateError containing all rejection reasons)

     **When to Use Promise.any():**

     - **Fastest Resource**: When fetching from multiple mirrors/CDNs and you want the first successful response
     - **Redundant Services**: When calling multiple redundant APIs and only need one to succeed
     - **Fallback Mechanisms**: When you have primary and backup data sources

     **Example:**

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

## What is BigInt and how is it different from Number?

- id: sudheerj-js-481
- tags: javascript, what-is-bigint-and-how-is-it-different-f
- level: senior

`BigInt` is a built-in JavaScript object (introduced in ES2020) that provides a way to represent whole numbers larger than 2^53 - 1 (the largest number JavaScript can reliably represent with the `Number` primitive).

 **Key Differences:**

 | Feature | Number | BigInt |
 |---------|--------|--------|
 | **Maximum Safe Integer** | 2^53 - 1 (9,007,199,254,740,991) | No theoretical limit |
 | **Syntax** | `42` | `42n` or `BigInt(42)` |
 | **Type** | `"number"` | `"bigint"` |
 | **Decimals** | Supports decimals | Integer only |
 | **Math Operations** | Works with Math object | Cannot use Math object |
 | **JSON** | Native JSON support | No native JSON support |
 | **Mixing Operations** | N/A | Cannot mix with Number without explicit conversion |

 **Creating BigInt:**

     ```javascript
     // Using 'n' suffix
     const bigInt1 = 9007199254740991n;
     const bigInt2 = 123456789012345678901234567890n;

     // Using BigInt() function
     const bigInt3 = BigInt("9007199254740991");
     const bigInt4 = BigInt(9007199254740991);

     console.log(typeof bigInt1); // "bigint"
     ```

 **Common Use Cases:**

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

 **Limitations:**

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

## What are private class fields in JavaScript?

- id: sudheerj-js-482
- tags: javascript, what-are-private-class-fields-in-javascr
- level: senior

Private class fields (introduced in ES2022) are class properties that are only accessible within the class itself. They are prefixed with a hash symbol (`#`) and provide true encapsulation in JavaScript classes.

 **Key Features:**

 1. **True Privacy**: Cannot be accessed from outside the class, even using bracket notation
 2. **Instance Privacy**: Each instance has its own private fields
 3. **Subclass Isolation**: Private fields are not inherited or accessible by subclasses
 4. **Hard Private**: Unlike convention-based privacy (e.g., `_privateField`), these are enforced by the language

 **Syntax and Examples:**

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

 **Benefits over Convention-Based Privacy:**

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

 **Private Fields with Inheritance:**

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

## What is the Array.prototype.at() method and why is it useful?

- id: sudheerj-js-483
- tags: javascript, what-is-the-array-prototype-at-method-an
- level: junior

The `at()` method (introduced in ES2022) allows you to access array elements using both positive and negative indices. It provides a simpler and more intuitive way to access elements from the end of an array.

 **Syntax:**

     ```javascript
     array.at(index)
     ```

 **Key Features:**

 1. **Negative Indexing**: Negative indices count from the end of the array
 2. **Cleaner Syntax**: More readable than traditional methods for accessing end elements
 3. **Works on Strings**: Also available on String.prototype
 4. **Returns undefined**: Returns `undefined` for out-of-bounds indices (like bracket notation)

 **Examples:**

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

 **Works with Strings:**

     ```javascript
     const text = 'Hello, World!';

     console.log(text.at(0));   // 'H'
     console.log(text.at(-1));  // '!'
     console.log(text.at(-6));  // 'W'
     ```

 **Real-World Use Cases:**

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

 **Benefits over Traditional Methods:**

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

## What is top-level await in JavaScript modules?

- id: sudheerj-js-484
- tags: javascript, what-is-top-level-await-in-javascript-mo
- level: senior

Top-level await is a feature (introduced in ES2022) that allows you to use the `await` keyword at the top level of ES modules, outside of async functions. This enables modules to act as asynchronous functions themselves.

 **Key Characteristics:**

 1. **Module-Only**: Only works in ES modules (not in scripts or CommonJS)
 2. **Blocks Execution**: The module graph execution pauses until the promise resolves
 3. **No Async Wrapper**: No need to wrap await in an async function
 4. **Import Dependency**: Modules that import a module using top-level await will wait for it

 **Before Top-Level Await:**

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

 **With Top-Level Await:**

     ```javascript
     // ✅ New way: Direct top-level await
     // config.js
     const response = await fetch('/api/config');
     const config = await response.json();

     export { config }; // config is guaranteed to be loaded
     ```

 **Real-World Use Cases:**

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

 **Module Import Blocking:**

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

 **Execution Order with Multiple Modules:**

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

 **Error Handling:**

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

 **Important Considerations:**

 1. **Performance**: Top-level await blocks the entire module graph, so use sparingly
 2. **Error Impact**: If a top-level await rejects and isn't caught, it can prevent module loading
 3. **Not for Scripts**: Only works in ES modules (files with `type="module"` or `.mjs` extension)
 4. **Circular Dependencies**: Be careful with circular imports when using top-level await

     ```javascript
     // ❌ Don't do this - blocks everything
     await new Promise(r => setTimeout(r, 10000)); // 10 second delay!

     // ✅ Better approach for initialization
     const dataPromise = fetch('/api/data').then(r => r.json());
     export const getData = () => dataPromise; // Let consumers decide when to await
     ```

---

## What are WeakRef and FinalizationRegistry used for?

- id: sudheerj-js-485
- tags: javascript, what-are-weakref-and-finalizationregistr
- level: senior

`WeakRef` and `FinalizationRegistry` are advanced features (introduced in ES2021) for managing memory and object lifecycles in JavaScript. They provide low-level control over garbage collection behavior.

 **WeakRef (Weak Reference):**

 A `WeakRef` creates a weak reference to an object, meaning it doesn't prevent the object from being garbage collected. Unlike regular references, holding a WeakRef doesn't keep the object alive.

 **Syntax:**

     ```javascript
     const weakRef = new WeakRef(targetObject);
     const obj = weakRef.deref(); // Get the object (or undefined if collected)
     ```

 **WeakRef Examples:**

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

 `FinalizationRegistry` allows you to register callbacks that run after objects are garbage collected. This enables cleanup actions when objects are no longer needed.

 **Syntax:**

     ```javascript
     const registry = new FinalizationRegistry((heldValue) => {
       // Cleanup callback when object is garbage collected
       console.log('Cleaning up:', heldValue);
     });

     registry.register(targetObject, heldValue, unregisterToken);
     ```

 **FinalizationRegistry Examples:**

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

 **Combined Example - Cache with Cleanup:**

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

 **Important Caveats:**

 1. **Non-Deterministic**: Garbage collection timing is unpredictable
 2. **No Guarantees**: The finalization callback may never run (e.g., if the process exits)
 3. **Performance**: These are advanced features; use only when necessary
 4. **Avoid Over-Use**: Regular JavaScript patterns are usually better
 5. **Not for Critical Logic**: Don't rely on finalization for business logic

 **When to Use:**

 - ✅ Caching large objects that can be recreated
 - ✅ Managing native resources (file handles, sockets)
 - ✅ Automatic cleanup of external resources
 - ✅ Memory-sensitive applications
 - ❌ Not for regular object lifecycle management
 - ❌ Not for critical cleanup (use explicit cleanup instead)

---

## What are logical assignment operators?

- id: sudheerj-js-486
- tags: javascript, what-are-logical-assignment-operators
- level: senior

Logical assignment operators (introduced in ES2021) combine logical operations (`&&`, `||`, `??`) with assignment (`=`). They provide a concise way to assign values based on logical conditions.

 **The Three Operators:**

 1. **`&&=`** - Logical AND assignment
 2. **`||=`** - Logical OR assignment 
 3. **`??=`** - Nullish coalescing assignment

 **Logical AND Assignment (&&=):**

 Assigns the right-hand value only if the left-hand value is truthy.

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

 **Logical OR Assignment (||=):**

 Assigns the right-hand value only if the left-hand value is falsy.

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

 **Nullish Coalescing Assignment (??=):**

 Assigns the right-hand value only if the left-hand value is `null` or `undefined` (nullish).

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

 **Comparison Table:**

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

 **Real-World Examples:**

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

 **Benefits:**

 1. **Concise**: Shorter than traditional if statements
 2. **Readable**: Clear intent - "assign if condition"
 3. **Safe**: Avoids unnecessary assignments and side effects
 4. **Performance**: Only evaluates right-hand side when needed

---

## What is the Temporal API and why is it proposed as a replacement for Date?

- id: sudheerj-js-487
- tags: javascript, what-is-the-temporal-api-and-why-is-it-p
- level: senior

The Temporal API is a modern proposal (Stage 3) to replace JavaScript's problematic `Date` object. It provides a better, more intuitive way to work with dates and times in JavaScript.

 **Problems with Date:**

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

 **Temporal API Types:**

 The Temporal API provides several specialized types:

 1. **`Temporal.PlainDate`** - Date without time (e.g., birthdays, holidays)
 2. **`Temporal.PlainTime`** - Time without date (e.g., daily alarm)
 3. **`Temporal.PlainDateTime`** - Date and time without time zone
 4. **`Temporal.ZonedDateTime`** - Date, time, and time zone
 5. **`Temporal.Instant`** - Exact moment in time (like timestamps)
 6. **`Temporal.Duration`** - Length of time
 7. **`Temporal.PlainYearMonth`** - Year and month (e.g., credit card expiry)
 8. **`Temporal.PlainMonthDay`** - Month and day (e.g., recurring anniversary)

 **Basic Examples:**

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

 **Real-World Use Cases:**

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

 **Comparison with Date:**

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

 **Current Status and Usage:**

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

 **Benefits of Temporal:**

 1. ✅ **Immutable**: Safer, predictable behavior
 2. ✅ **Intuitive API**: Months start at 1, not 0
 3. ✅ **Time Zone Aware**: First-class time zone support
 4. ✅ **Type Safe**: Different types for different use cases
 5. ✅ **Calendar Support**: Works with non-Gregorian calendars
 6. ✅ **Better Arithmetic**: Smart date calculations
 7. ✅ **ISO 8601**: Native support for standard date format
 8. ✅ **No Legacy Baggage**: Clean slate, modern design

---

## What is the difference between for loop and forEach

- id: sudheerj-js-488
- tags: javascript, what-is-the-difference-between-for-loop-
- level: junior

Both are used to iterate over arrays, but they differ in performance, flexibility, and purpose.

 The `for` loop is a core JavaScript statement that gives you full control over iteration:
      ```javascript
      const arr = [1, 2, 3];
      for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
      }
      ```

 The `forEach` is an array method introduced in ES5 that accepts a callback and calls it for each element:

      ```javascript
      const arr = [1, 2, 3];
      arr.forEach((num) => console.log(num));
      ```

 **Why is `for` loop faster?**

 `forEach` has two sources of overhead on every iteration: first, it
 invokes your callback using `.call()` (a function call has a cost).
 Second, it checks for empty slots in the array (`i in this`) on every
 single iteration even when the array has no empty slots at all. The
 `for` loop does neither of these things, and JavaScript engines like
 V8 are highly optimized for its simple counter pattern.

 **Why was `forEach` created?**

 For readability. The classic `for (let i = 0; i < arr.length; i++)`
 is noisy you have to declare a counter, write a condition, and
 increment manually, just to access each element. `forEach` hides all
 of that mechanics and lets you focus on the element itself. Arrow
 functions later made it even cleaner. However, they also made its
 optional `thisArg` parameter (used to set `this` inside the callback)
 mostly obsolete, since arrow functions inherit `this` automatically.

 **When to use which:**
      ```javascript
      // Use forEach — simple iterations where readability matters
      arr.forEach((num) => console.log(num));

      // Use for loop — when you need break, continue, or max performance
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) break; // impossible with forEach
      }
      ```

 **Note:** The `for` loop is strictly more powerful anything `forEach` does, `for` loop can do too, but not the other way around.

---

## What are Symbols and what are their use cases?

- id: sudheerj-js-489
- tags: javascript, what-are-symbols-and-what-are-their-use-
- level: junior

Symbol is a primitive data type introduced in ES6 that creates unique and immutable values. Each Symbol value is guaranteed to be unique, even if they have the same description.

     ```javascript
     const sym1 = Symbol('description');
     const sym2 = Symbol('description');
     console.log(sym1 === sym2); // false
     ```

 **Common use cases:**

 1. **Creating unique property keys:**
        ```javascript
        const id = Symbol('id');
        const obj = {
          [id]: 12345,
          name: 'John'
        };
        console.log(obj[id]); // 12345
        ```

 2. **Preventing property name collisions:**
        ```javascript
        const myLib = {
          [Symbol('internal')]: 'private data',
          publicMethod() {}
        };
        ```

 3. **Implementing well-known symbols (Symbol.iterator, Symbol.toStringTag, etc.):**
        ```javascript
        class Collection {
          *[Symbol.iterator]() {
            yield 1;
            yield 2;
          }
        }
        ```

 **Note:** Symbol properties are not enumerable in `for...in` loops or `Object.keys()`, making them useful for metadata and internal object properties.

---

## What is the difference between Object.create() and Object.assign()?

- id: sudheerj-js-490
- tags: javascript, what-is-the-difference-between-object-cr
- level: junior

`Object.create()` and `Object.assign()` serve completely different purposes:

 **Object.create()** creates a new object with a specified prototype:
     ```javascript
     const proto = { greet() { console.log('Hello'); } };
     const obj = Object.create(proto);
     obj.greet(); // 'Hello'
     console.log(Object.getPrototypeOf(obj) === proto); // true
     ```

 **Object.assign()** copies properties from source objects to a target object:
     ```javascript
     const target = { a: 1 };
     const source = { b: 2, c: 3 };
     Object.assign(target, source);
     console.log(target); // { a: 1, b: 2, c: 3 }
     ```

 **Key differences:**

 | Object.create() | Object.assign() |
 |----------------|-----------------|
 | Creates new object | Modifies existing object |
 | Sets prototype chain | Copies own properties |
 | For inheritance | For composition/merging |
 | Returns new object | Returns modified target |

     ```javascript
     // Object.create with properties
     const obj1 = Object.create(proto, {
       name: { value: 'John', writable: true }
     });

     // Object.assign with multiple sources
     const merged = Object.assign({}, source1, source2, source3);
     ```

---

## What are generator functions and how do they work?

- id: sudheerj-js-491
- tags: javascript, what-are-generator-functions-and-how-do-
- level: senior

Generator functions are special functions that can pause execution and resume later, allowing them to produce a sequence of values over time instead of computing them all at once.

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

 **Key features:**

 1. **Lazy evaluation:**
        ```javascript
        function* infiniteSequence() {
          let i = 0;
          while (true) {
            yield i++;
          }
        }
        ```

 2. **Two-way communication:**
        ```javascript
        function* twoWay() {
          const x = yield 'First';
          yield `Got: ${x}`;
        }

        const gen = twoWay();
        console.log(gen.next());      // { value: 'First', done: false }
        console.log(gen.next('data')); // { value: 'Got: data', done: false }
        ```

 3. **Delegating to other generators:**
        ```javascript
        function* gen1() { yield 1; yield 2; }
        function* gen2() {
          yield* gen1();
          yield 3;
        }
        ```

 **Practical uses:** iterating large datasets, implementing custom iterators, managing async flows (though async/await is now preferred).

---

## What is the Reflect API and when should you use it?

- id: sudheerj-js-492
- tags: javascript, what-is-the-reflect-api-and-when-should-
- level: senior

The Reflect API is a built-in object that provides methods for interceptable JavaScript operations. It mirrors many Object methods but with some improvements.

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

 **Advantages over Object methods:**

 1. **Returns boolean for success/failure:**
        ```javascript
        // Object.defineProperty throws on failure
        try {
          Object.defineProperty(obj, 'prop', { value: 1 });
        } catch (e) {}

        // Reflect.defineProperty returns boolean
        const success = Reflect.defineProperty(obj, 'prop', { value: 1 });
        ```

 2. **Works perfectly with Proxy traps:**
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

 3. **Function.prototype.apply made simpler:**
        ```javascript
        // Old way
        Function.prototype.apply.call(Math.max, null, [1, 2, 3]);

        // Reflect way
        Reflect.apply(Math.max, null, [1, 2, 3]); // 3
        ```

---

## How does JavaScript handle floating point precision issues?

- id: sudheerj-js-493
- tags: javascript, how-does-javascript-handle-floating-poin
- level: senior

JavaScript uses IEEE 754 double-precision (64-bit) floating-point format, which can cause precision issues with decimal numbers.

     ```javascript
     console.log(0.1 + 0.2); // 0.30000000000000004
     console.log(0.1 + 0.2 === 0.3); // false
     ```

 **Solutions:**

 1. **Using epsilon comparison:**
        ```javascript
        function areEqual(a, b) {
          return Math.abs(a - b) < Number.EPSILON;
        }
        console.log(areEqual(0.1 + 0.2, 0.3)); // true
        ```

 2. **Rounding to fixed decimals:**
        ```javascript
        const result = Math.round((0.1 + 0.2) * 100) / 100; // 0.3
        ```

 3. **Using toFixed() or toPrecision():**
        ```javascript
        const sum = (0.1 + 0.2).toFixed(2); // "0.30"
        const num = parseFloat(sum); // 0.3
        ```

 4. **Working with integers (cents instead of dollars):**
        ```javascript
        const price1 = 10; // $0.10 as 10 cents
        const price2 = 20; // $0.20 as 20 cents
        const total = price1 + price2; // 30 cents
        const dollars = total / 100; // $0.30
        ```

 5. **Using libraries for precise calculations:**
        ```javascript
        // decimal.js, big.js, or bignumber.js
        const Decimal = require('decimal.js');
        const result = new Decimal(0.1).plus(0.2); // 0.3
        ```

---

## What are tagged template literals and their practical uses?

- id: sudheerj-js-494
- tags: javascript, what-are-tagged-template-literals-and-th
- level: senior

Tagged template literals allow you to parse template literals with a function, giving you full control over the interpolation process.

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

 **Practical use cases:**

 1. **HTML escaping for security:**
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

 2. **Internationalization (i18n):**
        ```javascript
        function i18n(strings, ...values) {
          // Look up translation for the template
          return translate(strings, values);
        }

        const greeting = i18n`Hello ${userName}!`;
        ```

 3. **SQL query building:**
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

## What is the difference between Object.keys(), Object.values(), and Object.entries()?

- id: sudheerj-js-495
- tags: javascript, what-is-the-difference-between-object-ke
- level: junior

These three methods extract different parts of an object's own enumerable properties:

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

 **Common use cases:**

 1. **Object.keys() for iteration:**
        ```javascript
        Object.keys(person).forEach(key => {
          console.log(`${key}: ${person[key]}`);
        });
        ```

 2. **Object.values() for value processing:**
        ```javascript
        const sum = Object.values({ a: 1, b: 2, c: 3 })
          .reduce((acc, val) => acc + val, 0); // 6
        ```

 3. **Object.entries() for Map conversion:**
        ```javascript
        const map = new Map(Object.entries(person));
        
        // Or converting back from Map to Object
        const obj = Object.fromEntries(map);
        ```

 4. **Object.entries() for filtering:**
        ```javascript
        const filtered = Object.fromEntries(
          Object.entries(person).filter(([key, value]) => 
            typeof value === 'string'
          )
        );
        ```

 **Note:** All three methods only return own, enumerable properties, not inherited ones.

---

## What is the Intl.NumberFormat API and how is it used?

- id: sudheerj-js-496
- tags: javascript, what-is-the-intl-numberformat-api-and-ho
- level: junior

The `Intl.NumberFormat` API provides language-sensitive number formatting, allowing you to format numbers according to locale-specific conventions.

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

 **Currency formatting:**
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

 **Percentage formatting:**
     ```javascript
     const percentFormatter = new Intl.NumberFormat('en-US', {
       style: 'percent',
       minimumFractionDigits: 2
     });
     console.log(percentFormatter.format(0.1234)); // "12.34%"
     ```

 **Unit formatting:**
     ```javascript
     const distanceFormatter = new Intl.NumberFormat('en-US', {
       style: 'unit',
       unit: 'kilometer',
       unitDisplay: 'long'
     });
     console.log(distanceFormatter.format(50)); // "50 kilometers"
     ```

 **Advanced options:**
     ```javascript
     const formatter = new Intl.NumberFormat('en-US', {
       minimumFractionDigits: 2,
       maximumFractionDigits: 2,
       useGrouping: true
     });
     console.log(formatter.format(1234.5)); // "1,234.50"
     ```

---

## How do you implement method chaining in JavaScript?

- id: sudheerj-js-497
- tags: javascript, how-do-you-implement-method-chaining-in-
- level: senior

Method chaining is a pattern where multiple methods are called on the same object sequentially by returning `this` from each method.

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

 **Advanced pattern with error handling:**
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

 **Immutable chaining pattern:**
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

## What are the differences between Map and Object for storing key-value pairs?

- id: sudheerj-js-498
- tags: javascript, what-are-the-differences-between-map-and
- level: junior

While both Map and Object store key-value pairs, they have significant differences:

 **Key types:**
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

 **Size property:**
     ```javascript
     const map = new Map([['a', 1], ['b', 2]]);
     console.log(map.size); // 2

     const obj = { a: 1, b: 2 };
     console.log(Object.keys(obj).length); // Manual counting
     ```

 **Iteration:**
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

 **Comparison table:**

 | Feature | Map | Object |
 |---------|-----|--------|
 | Key types | Any type | String/Symbol only |
 | Size | `map.size` | `Object.keys(obj).length` |
 | Iteration | Direct iteration | Requires conversion |
 | Order | Insertion order guaranteed | Not guaranteed (pre-ES2015) |
 | Performance | Better for frequent additions/deletions | Better for simple lookups |
 | Prototype | No prototype pollution risk | Has prototype chain |
 | JSON support | No direct support | Native support |

 **When to use Map:**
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

 **When to use Object:**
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

## What is the purpose of Symbol.iterator and how do you use it?

- id: sudheerj-js-499
- tags: javascript, what-is-the-purpose-of-symbol-iterator-a
- level: senior

`Symbol.iterator` is a well-known symbol that specifies the default iterator for an object, making it iterable with `for...of` loops and spread operators.

     ```javascript
     // Built-in iterables use Symbol.iterator
     const arr = [1, 2, 3];
     const iterator = arr[Symbol.iterator]();

     console.log(iterator.next()); // { value: 1, done: false }
     console.log(iterator.next()); // { value: 2, done: false }
     console.log(iterator.next()); // { value: 3, done: false }
     console.log(iterator.next()); // { value: undefined, done: true }
     ```

 **Creating custom iterables:**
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

 **Using generator function:**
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

 **Practical example - infinite sequence:**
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

## How does the Intersection Observer API work?

- id: sudheerj-js-500
- tags: javascript, how-does-the-intersection-observer-api-w
- level: senior

The Intersection Observer API provides a way to asynchronously observe changes in the intersection of a target element with an ancestor element or the viewport.

 **Basic usage:**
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

 **Lazy loading images:**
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

 **Infinite scrolling:**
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

 **Options:**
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

 **Tracking visibility time:**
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
