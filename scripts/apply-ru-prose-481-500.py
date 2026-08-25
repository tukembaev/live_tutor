#!/usr/bin/env python3
"""Apply manual Russian prose translations for Q481-Q500 sections."""
from pathlib import Path

FILE = Path('/Users/arif/Desktop/live_tutor/javascript-interview-500.md')
text = FILE.read_text(encoding='utf-8')

REPLACEMENTS = [
    ('Common use cases and benefits:', 'Типичные сценарии и преимущества:'),
    (
        'The `at()` method (introduced in ES2022) allows you to access array elements using both positive and negative indices. It provides a simpler and more intuitive way to access elements from the end of an array.\n\n **Syntax:**',
        'Метод `at()` (ES2022) позволяет обращаться к элементам массива по положительным и отрицательным индексам. Это проще и нагляднее для доступа к элементам с конца массива.\n\n **Синтаксис:**',
    ),
    (' **Works with Strings:**', ' **Работает со строками:**'),
    (' **Real-World Use Cases:**', ' **Реальные сценарии:**'),
    (
        'Top-level await is a feature (introduced in ES2022) that allows you to use the `await` keyword at the top level of ES modules, outside of async functions. This enables modules to act as asynchronous functions themselves.\n\n **Key Characteristics:**',
        'Top-level await (ES2022) позволяет использовать `await` на верхнем уровне ES modules вне async functions. Модули могут вести себя как асинхронные функции.\n\n **Ключевые характеристики:**',
    ),
    (' 1. **Module-Only**: Only works in ES modules (not in scripts or CommonJS)',
     ' 1. **Только модули**: работает только в ES modules (не в scripts и CommonJS)'),
    (' 2. **Blocks Execution**: The module graph execution pauses until the promise resolves',
     ' 2. **Блокирует выполнение**: граф модулей приостанавливается, пока promise не выполнится'),
    (' 3. **No Async Wrapper**: No need to wrap await in an async function',
     ' 3. **Без async-обёртки**: не нужно оборачивать await в async function'),
    (' 4. **Import Dependency**: Modules that import a module using top-level await will wait for it',
     ' 4. **Зависимость import**: модули, импортирующие модуль с top-level await, будут ждать его'),
    (' **Before Top-Level Await:**', ' **До top-level await:**'),
    (' **With Top-Level Await:**', ' **С top-level await:**'),
    (' **Module Import Blocking:**', ' **Блокировка import:**'),
    (' **Execution Order with Multiple Modules:**', ' **Порядок выполнения нескольких модулей:**'),
    (' **Error Handling:**', ' **Обработка ошибок:**'),
    (' **Important Considerations:**', ' **Важные замечания:**'),
    (
        ' 1. **Performance**: Top-level await blocks the entire module graph, so use sparingly\n'
        ' 2. **Error Impact**: If a top-level await rejects and isn\'t caught, it can prevent module loading\n'
        ' 3. **Not for Scripts**: Only works in ES modules (files with `type="module"` or `.mjs` extension)\n'
        ' 4. **Circular Dependencies**: Be careful with circular imports when using top-level await',
        ' 1. **Производительность**: top-level await блокирует весь граф модулей — используйте умеренно\n'
        ' 2. **Влияние ошибок**: необработанный reject top-level await может помешать загрузке модуля\n'
        ' 3. **Не для scripts**: работает только в ES modules (файлы с `type="module"` или расширением `.mjs`)\n'
        ' 4. **Циклические зависимости**: осторожно с circular imports при top-level await',
    ),
    (
        '`WeakRef` and `FinalizationRegistry` are advanced features (introduced in ES2021) for managing memory and object lifecycles in JavaScript. They provide low-level control over garbage collection behavior.\n\n **WeakRef (Weak Reference):**\n\n A `WeakRef` creates a weak reference to an object, meaning it doesn\'t prevent the object from being garbage collected. Unlike regular references, holding a WeakRef doesn\'t keep the object alive.\n\n **Syntax:**',
        '`WeakRef` и `FinalizationRegistry` — продвинутые возможности (ES2021) для управления памятью и жизненным циклом объектов в JavaScript. Они дают низкоуровневый контроль над garbage collection.\n\n **WeakRef (слабая ссылка):**\n\n `WeakRef` создаёт слабую ссылку на объект и не мешает его сборке мусором. В отличие от обычных ссылок, WeakRef не удерживает объект живым.\n\n **Синтаксис:**',
    ),
    (' **WeakRef Examples:**', ' **Примеры WeakRef:**'),
    (
        ' `FinalizationRegistry` allows you to register callbacks that run after objects are garbage collected. This enables cleanup actions when objects are no longer needed.\n\n **Syntax:**',
        ' `FinalizationRegistry` позволяет регистрировать callbacks, выполняемые после сборки объектов мусором. Это даёт возможность очистки, когда объекты больше не нужны.\n\n **Синтаксис:**',
    ),
    (' **FinalizationRegistry Examples:**', ' **Примеры FinalizationRegistry:**'),
    (' **Combined Example - Cache with Cleanup:**', ' **Комбинированный пример — кэш с очисткой:**'),
    (' **Important Caveats:**', ' **Важные оговорки:**'),
    (
        ' 1. **Non-Deterministic**: Garbage collection timing is unpredictable\n'
        ' 2. **No Guarantees**: The finalization callback may never run (e.g., if the process exits)\n'
        ' 3. **Performance**: These are advanced features; use only when necessary\n'
        ' 4. **Avoid Over-Use**: Regular JavaScript patterns are usually better\n'
        ' 5. **Not for Critical Logic**: Don\'t rely on finalization for business logic\n\n **When to Use:**',
        ' 1. **Недетерминированность**: момент garbage collection непредсказуем\n'
        ' 2. **Без гарантий**: callback финализации может не выполниться (например, при завершении процесса)\n'
        ' 3. **Производительность**: продвинутые возможности — только при необходимости\n'
        ' 4. **Не злоупотреблять**: обычные паттерны JavaScript обычно лучше\n'
        ' 5. **Не для критичной логики**: не полагайтесь на финализацию в бизнес-логике\n\n **Когда использовать:**',
    ),
    (
        'Logical assignment operators (introduced in ES2021) combine logical operations (`&&`, `||`, `??`) with assignment (`=`). They provide a concise way to assign values based on logical conditions.\n\n **The Three Operators:**',
        'Логические операторы присваивания (ES2021) объединяют логические операции (`&&`, `||`, `??`) с присваиванием (`=`). Они дают краткий способ присвоить значение по логическому условию.\n\n **Три оператора:**',
    ),
    (' **Logical AND Assignment (&&=):**', ' **Логическое И с присваиванием (&&=):**'),
    (' **Logical OR Assignment (||=):**', ' **Логическое ИЛИ с присваиванием (||=):**'),
    (' **Nullish Coalescing Assignment (??=):**', ' **Nullish coalescing с присваиванием (??=):**'),
    (' **Comparison Table:**', ' **Сравнительная таблица:**'),
    (' **Real-World Examples:**', ' **Реальные примеры:**'),
    (' **Benefits:**', ' **Преимущества:**'),
    (
        'The Temporal API is a modern proposal (Stage 3) to replace JavaScript\'s problematic `Date` object. It provides a better, more intuitive way to work with dates and times in JavaScript.\n\n **Problems with Date:**',
        'Temporal API — современное предложение (Stage 3) на замену проблемному объекту `Date` в JavaScript. Оно даёт более удобный способ работы с датами и временем.\n\n **Проблемы Date:**',
    ),
    (' **Temporal API Types:**', ' **Типы Temporal API:**'),
    (
        ' The Temporal API provides several specialized types:\n\n 1. **`Temporal.PlainDate`** - Date without time (e.g., birthdays, holidays)\n 2. **`Temporal.PlainTime`** - Time without date (e.g., daily alarm)\n 3. **`Temporal.PlainDateTime`** - Date and time without time zone\n 4. **`Temporal.ZonedDateTime`** - Date, time, and time zone\n 5. **`Temporal.Instant`** - Exact moment in time (like timestamps)\n 6. **`Temporal.Duration`** - Length of time\n 7. **`Temporal.PlainYearMonth`** - Year and month (e.g., credit card expiry)\n 8. **`Temporal.PlainMonthDay`** - Month and day (e.g., recurring anniversary)\n\n **Basic Examples:**',
        ' Temporal API предоставляет несколько специализированных типов:\n\n 1. **`Temporal.PlainDate`** — дата без времени (дни рождения, праздники)\n 2. **`Temporal.PlainTime`** — время без даты (ежедневный будильник)\n 3. **`Temporal.PlainDateTime`** — дата и время без time zone\n 4. **`Temporal.ZonedDateTime`** — дата, время и time zone\n 5. **`Temporal.Instant`** — точный момент времени (как timestamp)\n 6. **`Temporal.Duration`** — длительность\n 7. **`Temporal.PlainYearMonth`** — год и месяц (срок карты)\n 8. **`Temporal.PlainMonthDay`** — месяц и день (ежегодная годовщина)\n\n **Базовые примеры:**',
    ),
    (' **Comparison with Date:**', ' **Сравнение с Date:**'),
    (' **Current Status and Usage:**', ' **Текущий статус и использование:**'),
    (' **Benefits of Temporal:**', ' **Преимущества Temporal:**'),
    (
        'Both are used to iterate over arrays, but they differ in performance, flexibility, and purpose.\n\n The `for` loop is a core JavaScript statement that gives you full control over iteration:',
        'Оба используются для итерации по массивам, но отличаются производительностью, гибкостью и назначением.\n\n Цикл `for` — базовый оператор JavaScript с полным контролем итерации:',
    ),
    (
        ' The `forEach` is an array method introduced in ES5 that accepts a callback and calls it for each element:',
        ' `forEach` — метод массива из ES5, принимающий callback и вызывающий его для каждого элемента:',
    ),
    (
        ' **Why is `for` loop faster?**\n\n `forEach` has two sources of overhead on every iteration: first, it\n invokes your callback using `.call()` (a function call has a cost).\n Second, it checks for empty slots in the array (`i in this`) on every\n single iteration even when the array has no empty slots at all. The\n `for` loop does neither of these things, and JavaScript engines like\n V8 are highly optimized for its simple counter pattern.\n\n **Why was `forEach` created?**\n\n For readability. The classic `for (let i = 0; i < arr.length; i++)`\n is noisy you have to declare a counter, write a condition, and\n increment manually, just to access each element. `forEach` hides all\n of that mechanics and lets you focus on the element itself. Arrow\n functions later made it even cleaner. However, they also made its\n optional `thisArg` parameter (used to set `this` inside the callback)\n mostly obsolete, since arrow functions inherit `this` automatically.\n\n **When to use which:**',
        ' **Почему `for` быстрее?**\n\n У `forEach` на каждой итерации два источника накладных расходов: вызов callback через `.call()` и проверка пустых слотов (`i in this`) даже в плотном массиве. Цикл `for` этого не делает, и движки вроде V8 сильно оптимизируют простой счётчик.\n\n **Зачем создали `forEach`?**\n\n Для читаемости. Классический `for (let i = 0; i < arr.length; i++)` шумный — нужны счётчик, условие и инкремент. `forEach` скрывает механику и фокусирует на элементе. Стрелочные функции упростили код ещё сильнее и сделали параметр `thisArg` почти ненужным.\n\n **Когда что использовать:**',
    ),
    (
        ' **Note:** The `for` loop is strictly more powerful anything `forEach` does, `for` loop can do too, but not the other way around.',
        ' **Примечание:** цикл `for` строго мощнее — всё, что делает `forEach`, может `for`, но не наоборот.',
    ),
    (
        'Symbol is a primitive data type introduced in ES6 that creates unique and immutable values. Each Symbol value is guaranteed to be unique, even if they have the same description.',
        'Symbol — примитивный тип из ES6, создающий уникальные неизменяемые значения. Каждый Symbol уникален, даже при одинаковом описании.',
    ),
    (' **Common use cases:**', ' **Типичные сценарии:**'),
    (
        ' 1. **Creating unique property keys:**',
        ' 1. **Уникальные ключи свойств:**',
    ),
    (
        ' 2. **Preventing property name collisions:**',
        ' 2. **Предотвращение коллизий имён свойств:**',
    ),
    (
        ' 3. **Implementing well-known symbols (Symbol.iterator, Symbol.toStringTag, etc.):**',
        ' 3. **Well-known symbols (Symbol.iterator, Symbol.toStringTag и др.):**',
    ),
    (
        ' **Note:** Symbol properties are not enumerable in `for...in` loops or `Object.keys()`, making them useful for metadata and internal object properties.',
        ' **Примечание:** свойства Symbol не перечисляются в `for...in` и `Object.keys()`, что удобно для метаданных и внутренних свойств.',
    ),
    (
        '`Object.create()` and `Object.assign()` serve completely different purposes:\n\n **Object.create()** creates a new object with a specified prototype:',
        '`Object.create()` и `Object.assign()` решают совершенно разные задачи:\n\n **Object.create()** создаёт новый объект с указанным прототипом:',
    ),
    (
        ' **Object.assign()** copies properties from source objects to a target object:',
        ' **Object.assign()** копирует свойства из исходных объектов в целевой:',
    ),
    (' **Key differences:**', ' **Ключевые различия:**'),
    (
        ' | Object.create() | Object.assign() |\n |----------------|-----------------|\n | Creates new object | Modifies existing object |\n | Sets prototype chain | Copies own properties |\n | For inheritance | For composition/merging |\n | Returns new object | Returns modified target |',
        ' | Object.create() | Object.assign() |\n |----------------|-----------------|\n | Создаёт новый объект | Изменяет существующий |\n | Задаёт цепочку прототипов | Копирует собственные свойства |\n | Для наследования | Для композиции/слияния |\n | Возвращает новый объект | Возвращает изменённый target |',
    ),
    (
        'Generator functions are special functions that can pause execution and resume later, allowing them to produce a sequence of values over time instead of computing them all at once.',
        'Генераторные функции — особые функции, которые могут приостанавливать выполнение и продолжать позже, выдавая последовательность значений со временем, а не вычисляя всё сразу.',
    ),
    (' **Key features:**', ' **Ключевые особенности:**'),
    (
        ' **Practical uses:** iterating large datasets, implementing custom iterators, managing async flows (though async/await is now preferred).',
        ' **Практическое применение:** итерация больших наборов данных, пользовательские итераторы, управление async-потоками (сейчас чаще async/await).',
    ),
    (
        'The Reflect API is a built-in object that provides methods for interceptable JavaScript operations. It mirrors many Object methods but with some improvements.',
        'Reflect API — встроенный объект с методами для перехватываемых операций JavaScript. Он дублирует многие методы Object с улучшениями.',
    ),
    (' **Advantages over Object methods:**', ' **Преимущества перед методами Object:**'),
    (
        'JavaScript uses IEEE 754 double-precision (64-bit) floating-point format, which can cause precision issues with decimal numbers.',
        'JavaScript использует формат IEEE 754 double-precision (64-bit), что может вызывать проблемы точности с десятичными числами.',
    ),
    (' **Solutions:**', ' **Решения:**'),
    (
        'Tagged template literals allow you to parse template literals with a function, giving you full control over the interpolation process.',
        'Tagged template literals позволяют разбирать template literals функцией, давая полный контроль над интерполяцией.',
    ),
    (' **Practical use cases:**', ' **Практические сценарии:**'),
    (
        'These three methods extract different parts of an object\'s own enumerable properties:',
        'Эти три метода извлекают разные части собственных перечисляемых свойств объекта:',
    ),
    (
        'The `Intl.NumberFormat` API provides language-sensitive number formatting, allowing you to format numbers according to locale-specific conventions.',
        'API `Intl.NumberFormat` обеспечивает языково-зависимое форматирование чисел по правилам локали.',
    ),
    (
        'Method chaining is a pattern where multiple methods are called on the same object sequentially by returning `this` from each method.',
        'Цепочка методов — паттерн, при котором несколько методов вызываются на одном объекте последовательно, потому что каждый возвращает `this`.',
    ),
    (
        ' **Advanced pattern with error handling:**',
        ' **Продвинутый паттерн с обработкой ошибок:**',
    ),
    (
        ' **Immutable chaining pattern:**',
        ' **Паттерн неизменяемой цепочки:**',
    ),
    (
        'While both Map and Object store key-value pairs, they have significant differences:\n\n **Key types:**',
        'И Map, и Object хранят пары ключ-значение, но есть существенные различия:\n\n **Типы ключей:**',
    ),
    (' **Size property:**', ' **Свойство size:**'),
    (' **Iteration:**', ' **Итерация:**'),
    (' **Comparison table:**', ' **Сравнительная таблица:**'),
    (
        ' | Feature | Map | Object |\n |---------|-----|--------|\n | Key types | Any type | String/Symbol only |\n | Size | `map.size` | `Object.keys(obj).length` |\n | Iteration | Direct iteration | Requires conversion |\n | Order | Insertion order guaranteed | Not guaranteed (pre-ES2015) |\n | Performance | Better for frequent additions/deletions | Better for simple lookups |\n | Prototype | No prototype pollution risk | Has prototype chain |\n | JSON support | No direct support | Native support |',
        ' | Свойство | Map | Object |\n |---------|-----|--------|\n | Типы ключей | Любые | Только String/Symbol |\n | Размер | `map.size` | `Object.keys(obj).length` |\n | Итерация | Прямая | Нужно преобразование |\n | Порядок | Порядок вставки гарантирован | Не гарантирован (до ES2015) |\n | Производительность | Лучше при частых добавлениях/удалениях | Лучше для простых lookup |\n | Прототип | Нет риска prototype pollution | Есть цепочка прототипов |\n | JSON | Нет прямой поддержки | Нативная поддержка |',
    ),
    (' **When to use Map:**', ' **Когда использовать Map:**'),
    (' **When to use Object:**', ' **Когда использовать Object:**'),
    (
        '`Symbol.iterator` is a well-known symbol that specifies the default iterator for an object, making it iterable with `for...of` loops and spread operators.',
        '`Symbol.iterator` — well-known symbol, задающий итератор по умолчанию для объекта, делая его итерируемым в `for...of` и spread.',
    ),
    (' **Creating custom iterables:**', ' **Создание пользовательских итерируемых объектов:**'),
    (' **Using generator function:**', ' **С использованием генераторной функции:**'),
    (
        ' **Practical example - infinite sequence:**',
        ' **Практический пример — бесконечная последовательность:**',
    ),
    (
        'The Intersection Observer API provides a way to asynchronously observe changes in the intersection of a target element with an ancestor element or the viewport.\n\n **Basic usage:**',
        'Intersection Observer API позволяет асинхронно наблюдать изменения пересечения целевого элемента с предком или viewport.\n\n **Базовое использование:**',
    ),
    (' **Lazy loading images:**', ' **Ленивая загрузка изображений:**'),
    (' **Infinite scrolling:**', ' **Бесконечная прокрутка:**'),
    (' **Options:**', ' **Опции:**'),
    (' **Tracking visibility time:**', ' **Отслеживание времени видимости:**'),
    (' **Note:** It mimic the concepts of classes with private variables and methods.', ' **Примечание:** имитирует концепции классов с приватными переменными и методами.'),
    (' **Benefits over convention-based privacy:**', ' **Преимущества перед конвенционной приватностью:**'),
    (' **Private fields with inheritance:**', ' **Приватные поля и наследование:**'),
]

for old, new in REPLACEMENTS:
    if old not in text:
        continue
    text = text.replace(old, new, 1)

FILE.write_text(text, encoding='utf-8')
print('applied', sum(1 for o, _ in REPLACEMENTS if o in FILE.read_text(encoding='utf-8')), 'remaining checks done')
