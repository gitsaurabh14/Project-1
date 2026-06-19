# DOM Fundamentals: Browser Rendering & Event Handling

## 📖 Overview

This project demonstrates the core concepts behind how browsers process web pages and how JavaScript interacts with the Document Object Model (DOM).

The objective is to understand the complete browser rendering pipeline and event system, including:

* Parsing
* Tokenization
* DOM Tree
* CSSOM Tree
* Render Tree
* Event Bubbling
* Event Capturing
* Event Delegation

---

# 1. Parsing

Parsing is the process where the browser reads HTML, CSS, and JavaScript files and converts them into structures it can understand.

### HTML Parsing Flow

```text
HTML Document
      ↓
 Tokenization
      ↓
 Parsing
      ↓
 DOM Tree
```

### Example

```html
<body>
    <h1>Hello World</h1>
</body>
```

The browser reads the HTML character by character and creates a DOM representation.

---

# 2. Tokenization

Tokenization is the first step of parsing.

The browser breaks HTML code into small pieces called **tokens**.

### Example

HTML:

```html
<h1>Hello</h1>
```

Generated Tokens:

```text
StartTagToken(h1)
TextToken(Hello)
EndTagToken(h1)
```

These tokens are then passed to the parser to construct the DOM Tree.

---

# 3. DOM Tree (Document Object Model)

The DOM Tree is a tree-like structure representing all HTML elements.

### Example

HTML:

```html
<html>
    <body>
        <h1>Hello</h1>
        <p>Welcome</p>
    </body>
</html>
```

DOM Tree:

```text
Document
│
└── html
    │
    └── body
        │
        ├── h1
        │   └── "Hello"
        │
        └── p
            └── "Welcome"
```

### JavaScript Interaction

```javascript
const heading = document.querySelector("h1");
heading.textContent = "DOM Updated";
```

JavaScript manipulates the DOM dynamically.

---

# 4. CSSOM Tree (CSS Object Model)

The CSSOM Tree is created after parsing CSS.

### Example

CSS:

```css
h1 {
    color: blue;
}

p {
    font-size: 16px;
}
```

CSSOM Structure:

```text
Stylesheet
│
├── h1
│   └── color: blue
│
└── p
    └── font-size: 16px
```

The browser uses CSSOM to determine how elements should appear.

---

# 5. Render Tree

The Render Tree combines:

```text
DOM Tree
      +
CSSOM Tree
      ↓
 Render Tree
```

### Purpose

The Render Tree contains only visible elements and their styles.

### Example

HTML:

```html
<h1>Hello</h1>
<p>Welcome</p>
```

CSS:

```css
p {
    display: none;
}
```

Render Tree:

```text
RenderRoot
│
└── h1
```

The `<p>` element is excluded because it is hidden.

---

# Browser Rendering Pipeline

```text
HTML
 ↓
Tokenization
 ↓
Parsing
 ↓
DOM Tree

CSS
 ↓
Tokenization
 ↓
Parsing
 ↓
CSSOM Tree

DOM Tree + CSSOM Tree
 ↓
Render Tree
 ↓
Layout
 ↓
Painting
 ↓
Screen Display
```

---

# 6. Event Bubbling

Event Bubbling means the event starts from the target element and moves upward through its ancestors.

### Example

```html
<div id="parent">
    <button id="child">Click</button>
</div>
```

```javascript
document.getElementById("parent").addEventListener("click", () => {
    console.log("Parent Clicked");
});

document.getElementById("child").addEventListener("click", () => {
    console.log("Button Clicked");
});
```

### Output

```text
Button Clicked
Parent Clicked
```

### Flow

```text
Button
  ↑
Parent
  ↑
Body
  ↑
Document
```

---

# 7. Event Capturing

Event Capturing is the opposite of bubbling.

The event travels from the root down to the target element.

### Example

```javascript
document.getElementById("parent").addEventListener(
    "click",
    () => {
        console.log("Parent Capturing");
    },
    true
);

document.getElementById("child").addEventListener(
    "click",
    () => {
        console.log("Button Capturing");
    },
    true
);
```

### Output

```text
Parent Capturing
Button Capturing
```

### Flow

```text
Document
  ↓
Body
  ↓
Parent
  ↓
Button
```

---

# 8. Event Delegation

Event Delegation is a technique where a parent element handles events for its child elements.

Instead of attaching listeners to multiple children, one listener is attached to the parent.

### Example

```html
<ul id="tasks">
    <li>Task 1</li>
    <li>Task 2</li>
    <li>Task 3</li>
</ul>
```

```javascript
document.getElementById("tasks").addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        console.log(e.target.textContent);
    }
});
```

### Benefits

* Better performance
* Less memory usage
* Works for dynamically added elements
* Cleaner code

---

# Event Propagation Flow

```text
CAPTURING PHASE
Document
  ↓
Body
  ↓
Parent
  ↓
Target

TARGET PHASE
Target Element

BUBBLING PHASE
Target
  ↑
Parent
  ↑
Body
  ↑
Document
```

---

# Key Takeaways

✅ Parsing converts code into browser-understandable structures.

✅ Tokenization breaks source code into tokens.

✅ DOM Tree represents HTML elements.

✅ CSSOM Tree represents CSS rules.

✅ Render Tree combines DOM and CSSOM.

✅ Event Bubbling moves upward from target to root.

✅ Event Capturing moves downward from root to target.

✅ Event Delegation improves performance by using a single parent event listener.

---

## 🚀 Learning Outcome

After completing this project, you should be able to:

* Understand how browsers render web pages.
* Manipulate the DOM efficiently.
* Handle events using bubbling and capturing.
* Implement event delegation for dynamic applications.
* Build interactive web applications with optimized event handling.
