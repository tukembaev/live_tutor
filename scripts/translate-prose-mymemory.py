#!/usr/bin/env python3
import json, re, time, urllib.parse, urllib.request, urllib.error
from pathlib import Path

FILE = Path('/Users/arif/Desktop/live_tutor/javascript-interview-500.md')
CP = Path('/Users/arif/Desktop/live_tutor/.cache/translate-431-500-prose.json')
START, END = 'sudheerj-js-431', 'sudheerj-js-500'

TITLES = {
    'What is the difference between dense and sparse arrays?': 'В чём разница между плотными и разреженными массивами?',
    'В чём разница между dense и sparse arrays?': 'В чём разница между плотными и разреженными массивами?',
    'What are the different ways to create sparse arrays?': 'Какие существуют способы создания разреженных массивов?',
    'Какие способы создания sparse arrays существуют?': 'Какие существуют способы создания разреженных массивов?',
    'What is the difference between setTimeout, setImmediate and process.nextTick?': 'В чём разница между setTimeout, setImmediate и process.nextTick?',
    'How do you reverse an array without modifying original array?': 'Как развернуть массив без изменения исходного?',
    'How do you create custom HTML element?': 'Как создать пользовательский HTML-элемент?',
    'What is global execution context?': 'Что такое глобальный контекст выполнения (global execution context)?',
    'What is function execution context?': 'Что такое контекст выполнения функции (function execution context)?',
    'What is debouncing?': 'Что такое debouncing?',
    'What is throttling?': 'Что такое throttling?',
    'What is optional chaining?': 'Что такое optional chaining?',
    'What is an environment record?': 'Что такое environment record?',
    'How to verify if a variable is an array?': 'Как проверить, что переменная — массив?',
    'What is pass by value and pass by reference?': 'Что такое передача по значению и по ссылке?',
    'What are the differences between primitives and non-primitives?': 'В чём разница между примитивами и не-примитивами?',
    'How do you create your own bind method using either call or apply method?': 'Как реализовать собственный bind через call или apply?',
    'What are the differences between pure and impure functions?': 'В чём разница между чистыми и нечистыми функциями?',
    'What is referential transparency?': 'Что такое референциальная прозрачность?',
    'What are the possible side-effects in javascript?': 'Какие побочные эффекты возможны в JavaScript?',
    'What are compose and pipe functions?': 'Что такое функции compose и pipe?',
    'What is module pattern?': 'Что такое паттерн Module?',
    'What is Function Composition?': 'Что такое композиция функций (Function Composition)?',
    'How to use await outside of async function prior to ES2022?': 'Как использовать await вне async-функции до ES2022?',
    'What is the purpose of the this keyword in JavaScript?': 'Для чего нужно ключевое слово this в JavaScript?',
    'What are the uses of closures?': 'Какие есть применения замыканий?',
    'What are the phases of execution context?': 'Какие фазы у контекста выполнения?',
    'What are the possible reasons for memory leaks?': 'Каковы возможные причины утечек памяти?',
    'What are the optimization techniques of V8 engine?': 'Какие техники оптимизации использует движок V8?',
    'What are the examples of built-in higher order functions?': 'Какие есть встроенные функции высшего порядка?',
    'What are the benefits higher order functions?': 'Каковы преимущества функций высшего порядка?',
    'How do you create polyfills for map, filter and reduce methods?': 'Как создать полифиллы для map, filter и reduce?',
    'What is the difference between map and forEach functions?': 'В чём разница между map и forEach?',
    'Give an example of statements affected by automatic semicolon insertion?': 'Приведите примеры операторов, на которые влияет автоматическая вставка точки с запятой',
    'What are the event phases of a browser?': 'Какие фазы события в браузере?',
    'What are the real world use cases of proxy?': 'Какие реальные сценарии использования Proxy?',
    'What are hidden classes?': 'Что такое hidden classes?',
    'What is inline caching?': 'Что такое inline caching?',
    'What are the different ways to execute external scripts?': 'Какие способы выполнения внешних скриптов существуют?',
    'What is Lexical Scope?': 'Что такое лексическая область видимости (Lexical Scope)?',
    'How to detect system dark mode in javascript?': 'Как определить тёмную тему системы в JavaScript?',
    'What is the purpose of requestAnimationFrame method?': 'Для чего нужен метод requestAnimationFrame?',
    'What is the difference between substring and substr methods?': 'В чём разница между substring и substr?',
    'How to find the number of parameters expected by a function?': 'Как узнать число параметров, ожидаемых функцией?',
    'What is globalThis, and what is the importance of it?': 'Что такое globalThis и зачем он нужен?',
    'What are the array mutation methods?': 'Какие методы массивов мутируют массив?',
    'What is module scope in JavaScript?': 'Что такое область видимости модуля в JavaScript?',
    'What are shadowing and illegal shadowing?': 'Что такое shadowing и illegal shadowing?',
    'Why is it important to remove event listeners after use?': 'Зачем удалять обработчики событий после использования?',
    'What is structuredClone and how is it used for deep copying objects?': 'Что такое structuredClone и как им глубоко копировать объекты?',
    'What is the difference between const and Object.freeze': 'В чём разница между const и Object.freeze',
    'What is Promise.any and when should it be used?': 'Что такое Promise.any и когда его использовать?',
    'What is BigInt and how is it different from Number?': 'Что такое BigInt и чем он отличается от Number?',
    'What are private class fields in JavaScript?': 'Что такое приватные поля класса в JavaScript?',
    'What is the Array.prototype.at() method and why is it useful?': 'Что делает Array.prototype.at() и зачем он нужен?',
    'What is top-level await in JavaScript modules?': 'Что такое top-level await в модулях JavaScript?',
    'What are WeakRef and FinalizationRegistry used for?': 'Для чего нужны WeakRef и FinalizationRegistry?',
    'What are logical assignment operators?': 'Что такое логические операторы присваивания?',
    'What is the Temporal API and why is it proposed as a replacement for Date?': 'Что такое Temporal API и почему он предлагается вместо Date?',
    'What is the difference between for loop and forEach': 'В чём разница между циклом for и forEach',
    'What are Symbols and what are their use cases?': 'Что такое Symbol и где они применяются?',
    'What is the difference between Object.create() and Object.assign()?': 'В чём разница между Object.create() и Object.assign()?',
    'What are generator functions and how do they work?': 'Что такое генераторные функции и как они работают?',
    'What is the Reflect API and when should you use it?': 'Что такое Reflect API и когда его использовать?',
    'How does JavaScript handle floating point precision issues?': 'Как JavaScript обрабатывает проблемы точности чисел с плавающей точкой?',
    'What are tagged template literals and their practical uses?': 'Что такое tagged template literals и где они применяются?',
    'What is the difference between Object.keys(), Object.values(), and Object.entries()?': 'В чём разница между Object.keys(), Object.values() и Object.entries()?',
    'What is the Intl.NumberFormat API and how is it used?': 'Что такое Intl.NumberFormat и как его использовать?',
    'How do you implement method chaining in JavaScript?': 'Как реализовать цепочку вызовов методов в JavaScript?',
    'What are the differences between Map and Object for storing key-value pairs?': 'В чём разница между Map и Object для хранения пар ключ-значение?',
    'What is the purpose of Symbol.iterator and how do you use it?': 'Для чего нужен Symbol.iterator и как его использовать?',
    'How does the Intersection Observer API work?': 'Как работает Intersection Observer API?',
}


def fetch_ru(text, attempt=0):
    if not text.strip():
        return text
    url = 'https://api.mymemory.translated.net/get?' + urllib.parse.urlencode({
        'q': text[:450], 'langpair': 'en|ru'
    })
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            data = json.loads(r.read().decode())
        if data.get('responseStatus') != 200:
            raise RuntimeError(data.get('responseDetails', data))
        return data['responseData']['translatedText']
    except urllib.error.HTTPError as e:
        if e.code == 429 and attempt < 20:
            time.sleep(5 + attempt * 3)
            return fetch_ru(text, attempt + 1)
        raise
    except Exception as e:
        if attempt < 12:
            time.sleep(2 + attempt * 2)
            return fetch_ru(text, attempt + 1)
        raise e


def protect_code(text):
    blocks = []
    def repl(m):
        t = f'__C{len(blocks)}__'
        blocks.append(m.group(0))
        return t
    return re.sub(r'```[\s\S]*?```|`[^`\n]+`', repl, text), blocks


def restore_code(text, blocks):
    for i, b in enumerate(blocks):
        text = text.replace(f'__C{i}__', b)
    return text


def translate_answer(text):
    protected, blocks = protect_code(text)
    chunks = []
    i = 0
    while i < len(protected):
        chunks.append(protected[i:i+450])
        i += 450
    out = []
    for c in chunks:
        if c.strip():
            out.append(fetch_ru(c))
            time.sleep(0.8)
        else:
            out.append(c)
    return restore_code(''.join(out), blocks)


def extract_range(text):
    sm = re.search(rf'^- id: {re.escape(START)}\s*$', text, re.M)
    em = re.search(rf'^- id: {re.escape(END)}\s*$', text, re.M)
    si = text.rfind('\n## ', 0, sm.start()) + 1
    ei = text.find('\n---', em.start()) + 5
    return text[:si], text[si:ei], text[ei:]


def parse_section(section):
    qs = []
    for chunk in re.split(r'\n(?=## )', section):
        if not chunk.strip():
            continue
        lines = chunk.split('\n')
        title = lines[0][3:].strip()
        meta, ans = [], []
        mode = 'meta'
        for line in lines[1:]:
            t = line.strip()
            if mode == 'meta' and re.match(r'^-(?: id|tags|level):', t, re.I):
                meta.append(line)
                continue
            if mode == 'meta' and not t:
                continue
            mode = 'ans'
            ans.append(line)
        qid = next((l.split(':',1)[1].strip() for l in meta if l.strip().startswith('- id:')), '')
        qs.append({'id': qid, 'title': title, 'meta': meta, 'answer': '\n'.join(ans).strip()})
    return qs


def main():
    text = FILE.read_text(encoding='utf-8')
    before, section, after = extract_range(text)
    qs = parse_section(section)
    cache = json.loads(CP.read_text()) if CP.exists() else {}
    print('questions', len(qs), 'cached', len(cache))

    for i, q in enumerate(qs, 1):
        q['title'] = TITLES.get(q['title'], q['title'])
        if q['id'] not in cache:
            print(f'{i}/{len(qs)} {q["id"]}')
            cache[q['id']] = translate_answer(q['answer'])
            CP.parent.mkdir(parents=True, exist_ok=True)
            CP.write_text(json.dumps(cache, ensure_ascii=False, indent=2), encoding='utf-8')

    parts = []
    for q in qs:
        parts.append(f"## {q['title']}\n\n" + '\n'.join(q['meta']) + '\n\n' + cache[q['id']])
    FILE.write_text(before + '\n\n---\n\n'.join(parts) + '\n\n---\n' + after, encoding='utf-8')
    print('DONE', qs[-1]['title'], len(qs))

if __name__ == '__main__':
    main()
