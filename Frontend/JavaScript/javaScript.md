# 🌈 JavaScript — Complete Beginner-Friendly Notes

> **A simple definition:** JavaScript is a programming language that helps us give instructions to a computer and build interactive websites, applications, tools, and servers.
>
> These notes use plain language, small examples, colorful section markers, diagrams, and flowcharts. Try the examples in a browser's developer console or a JavaScript runtime such as Node.js.

---

## 🧭 Contents

1. [What is JavaScript?](#-1-what-is-javascript)
2. [Where JavaScript runs](#-2-where-javascript-runs)
3. [Your first JavaScript](#-3-your-first-javascript)
4. [Values, variables, and data types](#-4-values-variables-and-data-types)
5. [Type conversion and truthy values](#-5-type-conversion-and-truthy-values)
6. [Operators](#-6-operators)
7. [Decisions and loops](#-7-decisions-and-loops)
8. [Functions](#-8-functions)
9. [Scope, hoisting, and closures](#-9-scope-hoisting-and-closures)
10. [Arrays](#-10-arrays)
11. [Objects](#-11-objects)
12. [The `this` keyword](#-12-the-this-keyword)
13. [Errors and debugging](#-13-errors-and-debugging)
14. [Asynchronous JavaScript](#-14-asynchronous-javascript)
15. [Modules](#-15-modules)
16. [JavaScript in the browser](#-16-javascript-in-the-browser)
17. [JSON, storage, and network requests](#-17-json-storage-and-network-requests)
18. [Classes and prototypes](#-18-classes-and-prototypes)
19. [Useful modern features](#-19-useful-modern-features)
20. [Good habits, safety, and accessibility](#-20-good-habits-safety-and-accessibility)
21. [Practice project: a simple task list](#-21-practice-project-a-simple-task-list)
22. [Quick reference and recap](#-22-quick-reference-and-recap)

---

## 🟦 1. What is JavaScript?

JavaScript (often shortened to **JS**) is a programming language. A program is a set of instructions that tells a computer what to do.

On a website, the three familiar technologies have different jobs:

| Technology | Main job | Simple comparison |
|---|---|---|
| **HTML** | Describes page content and structure | The building's frame |
| **CSS** | Describes how content looks | Paint and decoration |
| **JavaScript** | Describes behavior and actions | Lights, doors, and controls |

JavaScript can also be used outside web pages, for example to build command-line tools, servers, desktop apps, and automated scripts.

### What can JavaScript do?

- Respond when someone clicks, types, or submits a form.
- Update page text, styles, and content.
- Check form input and show helpful messages.
- Fetch data from a server and display it.
- Build games, charts, interactive tools, and applications.
- Run server-side code with a runtime such as Node.js.

### A simple mental model

```text
Input → JavaScript instructions → Output
```

For example:

```text
Button click → JavaScript adds 1 → Updated number appears
```

---

## 🟩 2. Where JavaScript runs

JavaScript is the language. A **runtime** is a program that can run JavaScript and provides useful features.

```mermaid
flowchart TD
    JS["JavaScript code"] --> R{"Where does it run?"}
    R -->|Website| B["Browser runtime"]
    R -->|Server or command line| N["Node.js runtime"]
    B --> BA["Browser features: DOM, events, fetch"]
    N --> NA["Node features: files, servers, process tools"]
```

- A **browser** provides web features such as the DOM, page events, and browser storage.
- **Node.js** provides features useful for servers and command-line programs.
- The JavaScript language is shared, but some APIs are different. For example, `document` is normally available in a browser page, not in a plain Node.js script.

### Ways to include JavaScript in a web page

An external file is usually the clearest option:

```html
<script src="app.js" defer></script>
```

`defer` tells the browser to run the script after it has read the HTML. This helps the script find page elements.

---

## 🟨 3. Your first JavaScript

```js
console.log("Hello, world!");
```

`console.log()` prints a value to the developer console. It is useful for learning and debugging.

JavaScript statements are commonly separated by new lines. Semicolons are allowed and often used:

```js
const name = "Mina";
console.log(`Hello, ${name}!`);
```

JavaScript is **case-sensitive**:

```js
const color = "blue";
// `Color` and `color` are different names.
```

### Comments

Comments are notes for people reading the code. JavaScript does not run them.

```js
// One-line comment

/*
  Multi-line
  comment
*/
```

---

## 🟧 4. Values, variables, and data types

A **value** is a piece of information, such as a name, number, or yes/no answer. A **variable** is a named place to store a value.

### Declare variables with `const` or `let`

```js
const country = "Japan"; // The variable cannot be reassigned.
let score = 0;           // The variable can be reassigned.

score = 10;
```

- Prefer **`const`** when you will not assign a different value to the variable.
- Use **`let`** when you need to reassign it.
- Avoid **`var`** in new code; its older scoping behavior can be surprising.

`const` prevents reassignment of the variable, but it does not freeze an object or array stored in that variable:

```js
const colors = ["blue"];
colors.push("green"); // Allowed: the array was changed.
// colors = [];       // Not allowed: this reassigns the const variable.
```

### JavaScript's main data types

#### Primitive values

Primitive values are simple values, not objects.

| Type | Example | Meaning |
|---|---|---|
| String | `"hello"` | Text |
| Number | `42`, `3.14` | Whole or decimal number |
| BigInt | `123n` | Very large integer |
| Boolean | `true`, `false` | Yes/no or on/off value |
| `undefined` | `undefined` | A value has not been assigned |
| `null` | `null` | Intentionally no value |
| Symbol | `Symbol("id")` | A unique identifier |

#### Objects

Objects hold related information or behavior. Arrays and functions are also objects in JavaScript.

```js
const person = { name: "Mina" }; // Object
const scores = [8, 9, 10];       // Array
const greet = () => "Hi";        // Function
```

### Find a value's type

```js
typeof "hello"; // "string"
typeof 42;      // "number"
typeof true;    // "boolean"
typeof {};      // "object"
typeof null;    // "object" — a long-standing JavaScript quirk
```

Use `Array.isArray(value)` to check whether a value is an array:

```js
Array.isArray([1, 2, 3]); // true
```

### `undefined` and `null`

- `undefined` often means a value was not provided or has not been set.
- `null` is commonly used to mean “there is intentionally no value.”

---

## 🟪 5. Type conversion and truthy values

JavaScript can convert values from one type to another. **Explicit conversion** is easier to understand than relying on surprising automatic conversions.

```js
Number("25");     // 25
String(25);       // "25"
Boolean("");      // false
```

### Some values that convert to numbers

```js
Number("12");    // 12
Number("hello"); // NaN (not a number)
Number("");      // 0
```

`NaN` is a special number value that means a calculation did not produce a valid number:

```js
Number.isNaN(Number("hello")); // true
```

### Truthy and falsy

When JavaScript needs a true/false answer, some values act like `false` and most other values act like `true`.

Falsy values include:

```text
false, 0, -0, 0n, "", null, undefined, NaN
```

Examples of truthy values include `"0"`, `"false"`, `[]`, and `{}`. Empty arrays and objects are truthy.

```js
if ("hello") {
  console.log("This runs because a non-empty string is truthy.");
}
```

---

## 🟥 6. Operators

Operators work with values.

### Math operators

```js
10 + 3; // 13 — add
10 - 3; // 7  — subtract
10 * 3; // 30 — multiply
10 / 3; // division
10 % 3; // 1  — remainder
2 ** 3; // 8  — power
```

### Comparison operators

```js
5 > 3;       // true
5 <= 5;      // true
"a" === "a"; // true
5 !== 3;     // true
```

Prefer **strict equality** (`===`) and strict inequality (`!==`). They compare without automatically converting between types.

```js
5 === "5"; // false
5 == "5";  // true — converts types first; usually avoid this in beginner code
```

### Logical operators

```js
true && true;  // true only when both sides are truthy
false || true; // true when at least one side is truthy
!true;         // false — not
```

`&&` and `||` can return one of their input values, not just `true` or `false`. They are often used for short-circuiting:

```js
const displayName = userName || "Guest";
```

### Nullish coalescing: `??`

Use `??` to choose a fallback only when the left side is `null` or `undefined`:

```js
const chosenCount = savedCount ?? 0;
```

Unlike `||`, it does not replace valid values such as `0` or `""`.

### Update a value

```js
let total = 4;
total += 2; // Same idea as total = total + 2
total++;    // Add one
```

---

## 🔀 7. Decisions and loops

### `if`, `else if`, and `else`

Use a conditional when the program needs to choose what to do:

```js
const temperature = 18;

if (temperature > 25) {
  console.log("It is warm.");
} else if (temperature < 10) {
  console.log("It is cold.");
} else {
  console.log("It is mild.");
}
```

### Ternary operator

For a small choice, use `? :`:

```js
const message = isSignedIn ? "Welcome back!" : "Please sign in.";
```

Use `if` when the choice is more complicated; it is easier to read.

### `switch`

Use `switch` when comparing one value with several possible cases:

```js
const day = "Saturday";

switch (day) {
  case "Saturday":
  case "Sunday":
    console.log("Weekend");
    break;
  default:
    console.log("Weekday");
}
```

`break` stops execution from continuing into the next case.

### Loops

Loops repeat work.

#### `for` loop

Use it when you need a counter or know how you want to move through a sequence:

```js
for (let index = 0; index < 3; index++) {
  console.log(index);
}
```

#### `while` loop

Use it when repetition should continue while a condition is true:

```js
let tries = 0;

while (tries < 3) {
  console.log("Try", tries);
  tries++;
}
```

Be sure the condition will eventually become false, or the loop may never stop.

#### `for...of`

Use it to get values from an iterable such as an array or string:

```js
for (const color of ["red", "green", "blue"]) {
  console.log(color);
}
```

#### `for...in`

Use it to visit enumerable property names on an object. For arrays, `for...of` or array methods are usually clearer.

```js
const settings = { theme: "dark", sound: true };

for (const key in settings) {
  console.log(key, settings[key]);
}
```

### Flowchart: choosing a path

```mermaid
flowchart TD
    A["Start"] --> B{"Is the user signed in?"}
    B -->|Yes| C["Show the account page"]
    B -->|No| D["Show the sign-in page"]
    C --> E["Continue"]
    D --> E
```

---

## 🧩 8. Functions

A **function** is a reusable set of instructions. It can accept inputs, called **parameters**, and can send back a result using `return`.

### Function declaration

```js
function add(first, second) {
  return first + second;
}

const answer = add(2, 3); // 5
```

Here, `first` and `second` are parameters. The values `2` and `3` are arguments.

### Function expression

```js
const multiply = function (first, second) {
  return first * second;
};
```

### Arrow function

Arrow functions are a shorter syntax often used for small functions and callbacks:

```js
const double = (number) => {
  return number * 2;
};
```

For one expression, you can leave out the braces and `return`:

```js
const doubleAgain = (number) => number * 2;
```

### Default parameters

```js
function greet(name = "friend") {
  return `Hello, ${name}!`;
}

greet(); // "Hello, friend!"
```

### Functions that do not return a value

If a function has no `return`, it returns `undefined`.

```js
function sayHi() {
  console.log("Hi!");
}
```

### Callback functions

A **callback** is a function passed to another function so it can be called later:

```js
const names = ["Bo", "Amira", "Kai"];
names.forEach((name) => console.log(name));
```

Callbacks are common in event listeners, array methods, timers, and asynchronous code.

---

## 🧠 9. Scope, hoisting, and closures

### Scope: where a name can be used

```js
const outside = "I can be used in this block";

if (true) {
  const inside = "I can only be used in this block";
  console.log(outside, inside);
}
```

- **Global scope:** Available broadly in a script or environment.
- **Function scope:** Available inside a function.
- **Block scope:** Available inside `{ }`; `let` and `const` use block scope.

Keep variables in the smallest scope that needs them.

### Hoisting and the temporal dead zone

JavaScript processes declarations before it runs code, but this does not mean every variable can be safely used before its declaration.

- A **function declaration** can generally be called before its written position.
- A `let` or `const` variable cannot be accessed before its declaration line. The earlier part of the block is called the **temporal dead zone**.

```js
// This works:
greet();
function greet() {
  console.log("Hello!");
}

// Accessing a `let` variable before its declaration would throw an error.
let count = 0;
```

Write declarations before using them to keep code easy to follow.

### Closure

A **closure** happens when a function remembers variables from the place where it was created, even after that outer function has finished.

```js
function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const nextCount = makeCounter();
nextCount(); // 1
nextCount(); // 2
```

The inner function keeps access to `count`. Closures are useful for keeping state and making functions with private data.

---

## 📚 10. Arrays

An **array** stores an ordered list of values. Indexes start at `0`.

```js
const fruits = ["apple", "pear", "mango"];

fruits[0];        // "apple"
fruits.length;    // 3
fruits[fruits.length - 1]; // "mango"
```

### Common array changes

```js
const items = ["book", "pen"];

items.push("bag");   // Add to the end
items.pop();         // Remove from the end
items.unshift("map"); // Add to the start
items.shift();       // Remove from the start
```

These methods change the existing array.

### Useful array methods

```js
const numbers = [1, 2, 3, 4];

const doubled = numbers.map((number) => number * 2);
const even = numbers.filter((number) => number % 2 === 0);
const firstBig = numbers.find((number) => number > 2);
const hasSmall = numbers.some((number) => number < 2);
const allPositive = numbers.every((number) => number > 0);
const sum = numbers.reduce((total, number) => total + number, 0);
```

| Method | Simple meaning | Changes the original array? |
|---|---|---|
| `map()` | Make a new value for every item | No |
| `filter()` | Keep items that pass a test | No |
| `find()` | Find the first item that passes a test | No |
| `some()` | Check whether at least one item passes | No |
| `every()` | Check whether all items pass | No |
| `reduce()` | Combine items into one result | No |
| `forEach()` | Run a function for each item | Not by itself |
| `sort()` | Sort items | **Yes** |
| `reverse()` | Reverse item order | **Yes** |

### Sorting numbers

By default, `sort()` compares values as strings. Give it a comparison function to sort numbers:

```js
const values = [20, 3, 100];
values.sort((a, b) => a - b); // [3, 20, 100]
```

### Spread and copying arrays

```js
const original = [1, 2];
const copy = [...original, 3]; // [1, 2, 3]
```

This makes a **shallow copy**: nested objects inside are still shared.

---

## 🧱 11. Objects

An **object** stores related information as key/value pairs. A key is also called a property name.

```js
const book = {
  title: "Small Steps",
  pages: 120,
  describe() {
    return `${this.title} has ${this.pages} pages.`;
  },
};

book.title;        // Dot notation
book["pages"];     // Bracket notation
book.describe();   // Call a method
```

Use bracket notation when a property name is stored in a variable or is not a simple identifier:

```js
const key = "title";
book[key]; // "Small Steps"
```

### Add, update, and remove properties

```js
book.author = "Sam"; // Add
book.pages = 125;    // Update
delete book.author;  // Remove
```

### Destructuring

Destructuring takes values out of objects or arrays:

```js
const user = { name: "Ari", city: "Lima" };
const { name, city } = user;

const coordinates = [12, 24];
const [x, y] = coordinates;
```

### Spread objects

```js
const originalUser = { name: "Ari", active: true };
const updatedUser = { ...originalUser, active: false };
```

Object spread creates a shallow copy and lets later properties replace earlier ones.

### Reference behavior and shallow copies

Objects and arrays are assigned and passed by reference. Two variables can point to the same object:

```js
const first = { score: 1 };
const second = first;
second.score = 5;

console.log(first.score); // 5
```

Copying with `{ ...first }` or `[...array]` copies only the outer level. Nested objects remain shared unless you copy them too.

### Optional chaining

Use `?.` to safely read a property that may not exist:

```js
const zip = customer.address?.zipCode;
```

If `address` is `null` or `undefined`, the expression returns `undefined` rather than throwing an error.

---

## 🎭 12. The `this` keyword

`this` is a value supplied by how a function is called. It is not always the same object.

In an object method call, `this` usually refers to the object before the dot:

```js
const lamp = {
  color: "yellow",
  describe() {
    return this.color;
  },
};

lamp.describe(); // "yellow"
```

Arrow functions do **not** create their own `this`; they use `this` from the surrounding context. This is useful in some callbacks, but it means an arrow function may not work as a regular object method when that method needs the object as `this`.

Use regular method syntax for object methods that rely on `this`:

```js
const user = {
  name: "Ari",
  sayName() {
    return this.name;
  },
};
```

---

## 🚨 13. Errors and debugging

An **error** tells you that something went wrong. Read the message and the line number; they are clues to the cause.

### Common kinds of errors

- **Syntax error:** The code does not follow JavaScript's grammar.
- **Reference error:** Code uses a name that cannot be found.
- **Type error:** An operation does not work with that kind of value.
- **Range error:** A value is outside an allowed range.

### Handle an error

```js
try {
  const data = JSON.parse("{not valid JSON}");
  console.log(data);
} catch (error) {
  console.error("Could not read the data:", error.message);
}
```

Use `finally` when cleanup should happen whether the operation succeeds or fails:

```js
try {
  // Try an operation
} catch (error) {
  console.error(error);
} finally {
  console.log("This section runs at the end.");
}
```

### Throw a useful error

```js
function getDiscount(price) {
  if (price < 0) {
    throw new Error("Price cannot be negative.");
  }
  return price * 0.1;
}
```

### Debugging checklist

1. Read the full error message.
2. Check the file and line mentioned.
3. Log important values with `console.log()`.
4. Check spelling, types, and whether a value is `null` or `undefined`.
5. Reduce the code to a small example and test again.
6. Remove temporary logs once you have finished debugging.

---

## ⏳ 14. Asynchronous JavaScript

Some work takes time: getting data from a server, reading a file, or waiting for a timer. **Asynchronous code** lets JavaScript continue with other work while waiting.

### Timer with a callback

```js
setTimeout(() => {
  console.log("This runs after about one second.");
}, 1000);
```

The delay is measured in milliseconds. It is a minimum wait, not a promise of exact timing.

### Promise

A **Promise** represents a result that may be available later. It can be:

- **Pending:** Still working.
- **Fulfilled:** Finished successfully.
- **Rejected:** Failed.

```js
fetch("/api/profile")
  .then((response) => response.json())
  .then((profile) => console.log(profile))
  .catch((error) => console.error("Request failed:", error));
```

### `async` and `await`

`async`/`await` is syntax that makes promise-based code easier to read:

```js
async function loadProfile() {
  try {
    const response = await fetch("/api/profile");

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const profile = await response.json();
    console.log(profile);
  } catch (error) {
    console.error("Could not load profile:", error);
  }
}
```

- An `async` function always returns a Promise.
- `await` waits for a Promise **inside an async function** (or at supported top-level module contexts).
- `fetch()` rejects for network-level failures, but an HTTP error such as `404` does not automatically reject. Check `response.ok`.
- Handle errors where your program can respond meaningfully; do not silently ignore them.

### Event loop: a simple picture

JavaScript runs regular code on a call stack. Browser or runtime features can handle waiting work; when it is ready, its callback is queued for JavaScript to run.

```mermaid
flowchart LR
    A["JavaScript code"] --> B["Call stack runs the current work"]
    B --> C["Start timer or request"]
    C --> D["Browser or runtime waits"]
    D --> E["Callback or Promise continuation is queued"]
    E --> F{"Is the call stack clear?"}
    F -->|Yes| G["Event loop lets queued work run"]
    G --> B
```

Promise callbacks (microtasks) are generally processed before timer callbacks (tasks) after the current stack finishes. The details can be advanced; the key beginner idea is that waiting work can finish later.

### Sequential and parallel waiting

If two independent requests can happen at the same time, `Promise.all()` can wait for both:

```js
const [profile, messages] = await Promise.all([
  loadProfile(),
  loadMessages(),
]);
```

If one Promise rejects, `Promise.all()` rejects. `Promise.allSettled()` can be useful when you want the result of every operation whether it succeeded or failed.

---

## 📦 15. Modules

Modules let you split a program into separate files and share selected values between them.

### Export from one file

```js
// math.js
export function add(a, b) {
  return a + b;
}

export const taxRate = 0.1;
```

### Import into another file

```js
// app.js
import { add, taxRate } from "./math.js";

console.log(add(2, 3));
console.log(taxRate);
```

HTML can load a module with:

```html
<script type="module" src="app.js"></script>
```

Modules have their own scope and use strict mode automatically. In browsers, opening module files directly from a local `file:` URL can be restricted; use a local development server.

---

## 🌐 16. JavaScript in the browser

The browser adds APIs that JavaScript can use to work with a web page.

### The DOM

The **Document Object Model (DOM)** is the browser's live object representation of the HTML page. JavaScript can use it to find and update elements.

```js
const heading = document.querySelector("h1");

if (heading) {
  heading.textContent = "Hello from JavaScript!";
}
```

> For a full, separate guide with DOM trees and more examples, see [DOM.md](./DOM.md).

### Events

An event is something that happens, such as a click or form submission:

```js
const button = document.querySelector("#save-button");

button?.addEventListener("click", () => {
  console.log("Button clicked");
});
```

### Forms

Prevent the browser's default form submission when handling it in JavaScript:

```js
const form = document.querySelector("#search-form");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Handle the search here.");
});
```

---

## 🔗 17. JSON, storage, and network requests

### JSON

**JSON** is a text format often used to send data between programs. It looks similar to JavaScript object syntax, but it is a separate data format.

```js
const person = { name: "Mina", active: true };

const jsonText = JSON.stringify(person); // Object → JSON text
const parsedPerson = JSON.parse(jsonText); // JSON text → JavaScript value
```

JSON supports objects, arrays, strings, numbers, booleans, and `null`. It does not directly support functions or `undefined`.

Parsing invalid JSON throws an error, so use `try...catch` when the input may be invalid.

### Browser storage

`localStorage` stores string values in the browser and can keep them after the page is closed:

```js
localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme");
localStorage.removeItem("theme");
```

To store an object, convert it to JSON text and parse it when reading:

```js
const settings = { theme: "dark" };
localStorage.setItem("settings", JSON.stringify(settings));

const savedText = localStorage.getItem("settings");
const savedSettings = savedText ? JSON.parse(savedText) : null;
```

Storage can be unavailable or full in some situations, and parsing saved text can fail. Treat stored data as input that needs checking. Do not store passwords or sensitive secrets in browser storage.

### Fetch data from a server

```js
async function loadItems() {
  const response = await fetch("/api/items");

  if (!response.ok) {
    throw new Error(`Could not load items (${response.status})`);
  }

  return response.json();
}
```

The server must allow the request under its security and cross-origin rules. Never assume that data received from a server is valid; validate it before relying on it.

---

## 🏗️ 18. Classes and prototypes

JavaScript uses **prototypes** to share behavior between objects. `class` syntax is a convenient way to create objects with shared methods.

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name} makes a sound.`;
  }
}

const pet = new Animal("Pip");
pet.speak();
```

- `class` defines a kind of object.
- `constructor()` runs when a new instance is created.
- `new` creates an instance.
- Methods are shared through the class prototype.

### Inheritance

```js
class Dog extends Animal {
  speak() {
    return `${this.name} barks.`;
  }
}

const dog = new Dog("Rex");
dog.speak(); // "Rex barks."
```

Use inheritance when it clearly models a real shared relationship. For small programs, plain objects and functions are often simpler.

---

## ✨ 19. Useful modern features

### Template literals

Backticks let you insert values into strings and write multi-line text:

```js
const name = "Mina";
const greeting = `Hello, ${name}!`;
```

### Destructuring

```js
const { title } = { title: "Notes", page: 1 };
const [first, second] = ["a", "b"];
```

### Spread syntax

Spread copies or expands iterable items and object properties:

```js
const moreNumbers = [...[1, 2], 3];
const updated = { ...{ mode: "light" }, mode: "dark" };
```

Remember: these are shallow copies.

### Rest parameters

Rest parameters gather many arguments into an array:

```js
function addAll(...numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

addAll(1, 2, 3); // 6
```

### Optional chaining and nullish coalescing

```js
const city = user.address?.city ?? "Unknown";
```

This safely reads a possibly missing address and provides a fallback only if the result is `null` or `undefined`.

### `Map` and `Set`

- `Map` stores key/value pairs and can use many kinds of values as keys.
- `Set` stores unique values.

```js
const visits = new Map();
visits.set("home", 3);
visits.get("home"); // 3

const uniqueTags = new Set(["js", "web", "js"]);
uniqueTags.size; // 2
```

### Useful values and methods

```js
Math.round(4.6);       // 5
Math.max(3, 8, 2);     // 8
Number("42");          // 42
" hello ".trim();      // "hello"
"hello".includes("ell"); // true
```

---

## 🛡️ 20. Good habits, safety, and accessibility

### Write readable code

- Choose names that explain what a value means: `totalPrice` is clearer than `x`.
- Prefer `const`; use `let` only when reassignment is needed.
- Keep functions focused on one job.
- Use strict comparisons such as `===`.
- Avoid deeply nested conditions when a clearer early return or helper function works.
- Format code consistently.

### Check input

Input can come from forms, URLs, storage, files, and servers. Check that it is the kind of value your program expects before using it.

```js
function getSafeQuantity(value) {
  const quantity = Number(value);
  return Number.isInteger(quantity) && quantity >= 0 ? quantity : 0;
}
```

### Treat text as text

When displaying a user's text in a page, prefer `textContent`:

```js
messageElement.textContent = userMessage;
```

Do not treat untrusted input as HTML. Inserting untrusted strings as markup can create cross-site scripting (XSS) problems.

### Keep secrets on the server

Code and configuration sent to a browser can be inspected by users. Do not put private keys, passwords, or server secrets in front-end JavaScript.

### Make interactive pages accessible

- Use real `<button>` elements for actions and `<a>` elements for navigation.
- Make controls usable with a keyboard.
- Give form fields clear labels.
- Keep important status messages visible and understandable.
- Do not rely on color alone to communicate meaning.

---

## 🧑‍💻 21. Practice project: a simple task list

This small browser example combines variables, arrays, functions, events, and the DOM.

```html
<label for="task-input">New task</label>
<input id="task-input" type="text">
<button id="add-task" type="button">Add task</button>
<ul id="task-list"></ul>

<script>
  const taskInput = document.querySelector("#task-input");
  const addButton = document.querySelector("#add-task");
  const taskList = document.querySelector("#task-list");
  const tasks = [];

  function renderTasks() {
    taskList.replaceChildren();

    for (const task of tasks) {
      const item = document.createElement("li");
      item.textContent = task;
      taskList.append(item);
    }
  }

  addButton.addEventListener("click", () => {
    const task = taskInput.value.trim();

    if (task === "") {
      return;
    }

    tasks.push(task);
    taskInput.value = "";
    renderTasks();
    taskInput.focus();
  });
</script>
```

### What happens?

```mermaid
flowchart TD
    A["Person types a task"] --> B["Person clicks Add task"]
    B --> C["JavaScript reads and trims the input"]
    C --> D{"Is the task empty?"}
    D -->|Yes| E["Do nothing"]
    D -->|No| F["Add task to the array"]
    F --> G["Build list items with textContent"]
    G --> H["Show the updated task list"]
```

The example uses `textContent` for user-provided text, so the text is displayed as text instead of being treated as HTML.

---

## 🚀 22. Quick reference and recap

### Which declaration should I use?

| Need | Use |
|---|---|
| A value that will not be reassigned | `const` |
| A value that needs reassignment | `let` |
| New code using older `var` behavior | Usually avoid `var` |

### Which array method should I use?

| Goal | Method |
|---|---|
| Change every item into a new value | `map()` |
| Keep only matching items | `filter()` |
| Find one matching item | `find()` |
| Check whether any item matches | `some()` |
| Check whether all items match | `every()` |
| Combine items into one value | `reduce()` |

### Which async tool should I use?

| Need | Tool |
|---|---|
| Wait for a Promise in readable code | `async` / `await` |
| Handle several independent Promises together | `Promise.all()` |
| Run a callback after a delay | `setTimeout()` |
| Request a resource in the browser | `fetch()` |

### The big picture

```mermaid
flowchart LR
    I["Values and data"] --> P["JavaScript instructions"]
    P --> D{"Make a decision"}
    D --> L["Repeat work with a loop"]
    D --> F["Use a function"]
    L --> F
    F --> O["Return a result or update the environment"]
```

> **Remember:** JavaScript stores and works with values. Variables give values names. Conditions choose a path. Loops repeat work. Functions package reusable steps. Objects and arrays organize data. Asynchronous tools help with work that finishes later. In a browser, JavaScript can use APIs such as the DOM to update a web page.

### A beginner learning path

```text
Values and variables
        ↓
Conditions and loops
        ↓
Functions and scope
        ↓
Arrays and objects
        ↓
DOM and browser events
        ↓
Promises, async/await, and fetch
        ↓
Modules and larger projects
```

**Keep practicing:** change the examples, predict what they will do, run them, and investigate any errors. Small experiments are one of the best ways to learn JavaScript.