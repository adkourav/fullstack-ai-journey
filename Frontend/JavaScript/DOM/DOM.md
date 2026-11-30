# 🌳 The DOM — Simple, Stylish Notes

> **In one sentence:** The DOM is the browser's live, tree-shaped model of a web page. JavaScript can use it to read and change the page.

---

## 🧭 Contents

- [1. What is the DOM?](#-1-what-is-the-dom)
- [2. Why do we use it?](#-2-why-do-we-use-it)
- [3. How the DOM is built](#-3-how-the-dom-is-built)
- [4. The DOM tree](#-4-the-dom-tree)
- [5. Finding and changing elements](#-5-finding-and-changing-elements)
- [6. Events: making pages respond](#-6-events-making-pages-respond)
- [7. A complete mini example](#-7-a-complete-mini-example)
- [8. Useful DOM methods](#-8-useful-dom-methods)
- [9. Common mistakes and good habits](#-9-common-mistakes-and-good-habits)
- [10. Quick recap](#-10-quick-recap)

---

## 🌱 1. What is the DOM?

**DOM** means **Document Object Model**.

When a browser opens an HTML page, it reads the HTML and creates a collection of objects that represents the page. That collection is called the DOM.

Think of it like this:

- **HTML** is the recipe or blueprint.
- **The DOM** is the browser's live, organized version of that page.
- **JavaScript** is the tool we use to inspect or update that live version.

For example, this HTML:

```html
<h1>Hello!</h1>
<p>Welcome to my page.</p>
```

becomes objects in the DOM that JavaScript can find and work with.

> **Important:** Changing the DOM changes what the browser displays. It does not automatically rewrite the original `.html` file on your computer.

---

## 🎯 2. Why do we use it?

Without the DOM, a page would mostly stay the same after it loaded. The DOM lets JavaScript make a page **interactive and up to date**.

| What you want to do | Example |
|---|---|
| Change text | Show “Welcome back!” after a user signs in |
| Change styles | Highlight a selected menu item |
| Add or remove content | Add a new task to a to-do list |
| Respond to actions | Run code when a button is clicked |
| Read form values | Check what someone typed into a search box |

### The basic idea

```text
Find an element  →  Change it or listen to it  →  The page responds
```

---

## ⚙️ 3. How the DOM is built

The browser turns HTML into the DOM while loading a page. JavaScript can then work with the DOM.

```mermaid
flowchart LR
    A["HTML file"] --> B["Browser reads HTML"]
    B --> C["Browser builds the DOM tree"]
    C --> D["JavaScript finds or changes nodes"]
    D --> E["Browser displays the updated page"]
    F["User action"] --> G["Event happens"]
    G --> D
```

The browser also uses CSS to work out how the page should look. The DOM represents the page's content and structure; CSS rules control its appearance.

---

## 🌳 4. The DOM tree

The DOM is arranged like a family tree. One element can contain other elements.

Here is a small HTML page:

```html
<body>
  <h1>My page</h1>
  <p>Hello, world!</p>
</body>
```

Its simplified DOM tree looks like this:

```mermaid
graph TD
    D["document"] --> H["html"]
    H --> B["body"]
    B --> T["h1"]
    T --> TX1["Text: My page"]
    B --> P["p"]
    P --> TX2["Text: Hello, world!"]
```

### Tree vocabulary

- **Node:** Any item in the DOM tree, such as an element or a piece of text.
- **Element:** An HTML tag represented in the DOM, such as `<p>` or `<button>`.
- **Parent:** An element that contains another node.
- **Child:** A node inside another node.
- **Sibling:** Nodes that share the same parent.

For example, in the tree above, `body` is the parent of `h1` and `p`. The `h1` and `p` are siblings.

---

## 🔎 5. Finding and changing elements

Most DOM work follows three steps:

1. **Select** an element.
2. **Do something** with it.
3. **See the change** in the page.

### Select an element

```html
<h1 id="page-title">Hello!</h1>
<p class="message">Welcome.</p>
```

```js
const title = document.querySelector("#page-title");
const message = document.querySelector(".message");
```

`querySelector()` uses a CSS selector:

- `"#page-title"` selects an element with that ID.
- `".message"` selects an element with that class.
- `"p"` selects the first paragraph.

To select **all** matching elements, use `querySelectorAll()`:

```js
const paragraphs = document.querySelectorAll("p");
```

### Change text

```js
title.textContent = "Welcome to my page!";
```

Use `textContent` when you want to set plain text.

### Change a style

```js
title.style.color = "royalblue";
```

For reusable styling, it is often cleaner to add or remove a CSS class:

```js
title.classList.add("highlight");
title.classList.remove("highlight");
title.classList.toggle("highlight");
```

```css
.highlight {
  color: royalblue;
  background-color: #eaf2ff;
}
```

### Create and add an element

```js
const newItem = document.createElement("li");
newItem.textContent = "Practice JavaScript";
document.querySelector("#tasks").append(newItem);
```

This creates a new list item, gives it text, and adds it to the element with the ID `tasks`.

---

## 🖱️ 6. Events: making pages respond

An **event** is something that happens on a page. A click, a key press, or a form submission are all events.

Use `addEventListener()` to run a function when an event happens:

```html
<button id="hello-button">Say hello</button>
<p id="hello-message"></p>
```

```js
const button = document.querySelector("#hello-button");
const message = document.querySelector("#hello-message");

button.addEventListener("click", () => {
  message.textContent = "Hello there!";
});
```

### Event flow

```mermaid
flowchart TD
    A["A person clicks the button"] --> B["Browser creates a click event"]
    B --> C["The event listener runs"]
    C --> D["JavaScript updates the DOM"]
    D --> E["The browser shows the new message"]
```

---

## 🧪 7. A complete mini example

This tiny counter combines selection, events, and DOM updates:

```html
<p>Count: <span id="count">0</span></p>
<button id="add-one">Add one</button>

<script>
  const countText = document.querySelector("#count");
  const addButton = document.querySelector("#add-one");
  let count = 0;

  addButton.addEventListener("click", () => {
    count += 1;
    countText.textContent = count;
  });
</script>
```

**What happens?**

1. JavaScript finds the number and the button.
2. It waits for a click on the button.
3. Each click increases `count`.
4. `textContent` puts the new number into the DOM.
5. The browser displays the updated number.

---

## 🧰 8. Useful DOM methods

| Method or property | What it does |
|---|---|
| `document.querySelector("...")` | Finds the first element matching a CSS selector |
| `document.querySelectorAll("...")` | Finds all elements matching a CSS selector |
| `element.textContent` | Reads or sets an element's text |
| `element.classList.add("...")` | Adds a CSS class |
| `element.classList.remove("...")` | Removes a CSS class |
| `element.classList.toggle("...")` | Adds a class if missing, or removes it if present |
| `document.createElement("...")` | Creates a new element |
| `element.append(...)` | Adds content at the end of an element |
| `element.remove()` | Removes an element |
| `element.addEventListener("...", fn)` | Runs a function when an event occurs |

---

## ✅ 9. Common mistakes and good habits

### Check that an element exists

If a selector does not find anything, it returns `null`. Trying to use that missing element can cause an error.

```js
const button = document.querySelector("#save-button");

if (button) {
  button.addEventListener("click", () => {
    console.log("Saved!");
  });
}
```

### Make sure the HTML is ready

If JavaScript runs before the browser has read an element, a selector may not find it. One simple option is to put the `<script>` tag near the end of the `<body>`. Another is to use `defer`:

```html
<script src="app.js" defer></script>
```

With `defer`, the browser runs the external script after it has parsed the HTML.

### Use `textContent` for plain text

When you want to show text, use `textContent`. Avoid inserting untrusted text as HTML; treating input as markup can create security problems.

### Prefer CSS classes for styling

Use `classList` to switch named styles on or off. It keeps styling in CSS and behavior in JavaScript.

### Remember that `querySelector()` returns only one match

Use `querySelectorAll()` when you need to work with multiple matching elements.

---

## ✨ 10. Quick recap

> **HTML gives the page its structure. The DOM is the browser's live model of that structure. JavaScript uses the DOM to find, change, add, remove, and respond to parts of the page.**

```text
HTML → Browser builds DOM → JavaScript works with DOM → Updated page
```

### Keep these three steps in mind

```text
SELECT  →  LISTEN OR CHANGE  →  UPDATE
```

You now know the core idea behind interactive websites: **JavaScript talks to the DOM, and the browser shows the result.**