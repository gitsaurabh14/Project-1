const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const categorySelect = document.getElementById("categorySelect");
const taskContainer = document.getElementById("taskContainer");

const themeToggle = document.getElementById("themeToggle");

const compareBtn = document.getElementById("compareBtn");
const attributeInput = document.getElementById("attributeInput");

let taskId = 1;

/* =====================================================
   TASK CREATION
   createElement()
   createTextNode()
   append()
===================================================== */

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (!title) return;

  createTask(title, categorySelect.value);

  taskForm.reset();
});

function createTask(title, category) {
  const card = document.createElement("div");

  card.classList.add("task-card");

  /* ==========================================
       CUSTOM DATA ATTRIBUTES
    ========================================== */

  card.setAttribute("data-id", taskId);

  card.setAttribute("data-status", "pending");

  card.setAttribute("data-category", category);

  // dataset usage

  card.dataset.id = taskId;
  card.dataset.status = "pending";
  card.dataset.category = category;

  /* ==========================================
       LEFT SECTION
    ========================================== */

  const left = document.createElement("div");
  left.classList.add("task-left");

  const titleElement = document.createElement("h3");
  titleElement.classList.add("task-title");

  const textNode = document.createTextNode(title);

  titleElement.appendChild(textNode);

  const categoryElement = document.createElement("p");
  categoryElement.classList.add("task-category");

  categoryElement.textContent = `Category: ${category}`;

  left.append(titleElement, categoryElement);

  /* ==========================================
       ACTION BUTTONS
    ========================================== */

  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  editBtn.dataset.action = "edit";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.classList.add("complete-btn");
  completeBtn.dataset.action = "complete";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.dataset.action = "delete";

  actions.append(editBtn, completeBtn, deleteBtn);
  card.append(left, actions);
  taskContainer.appendChild(card);
  taskId++;
}

/* =======================================
   EVENT DELEGATION
   Single listener for all task buttons
======================================= */

taskContainer.addEventListener("click", function (event) {
  const button = event.target;
  if (!button.dataset.action) return;
  const taskCard = button.closest(".task-card");
  const action = button.dataset.action;
  if (action === "delete") {
    /* remove() */
    taskCard.remove();
  }

  if (action === "complete") {
    const currentStatus = taskCard.getAttribute("data-status");
    if (currentStatus === "pending") {
      taskCard.setAttribute("data-status", "completed");
      taskCard.dataset.status = "completed";
      taskCard.classList.add("completed");
      button.textContent = "Completed";
    } else {
      taskCard.setAttribute("data-status", "pending");
      taskCard.dataset.status = "pending";
      taskCard.classList.remove("completed");
      button.textContent = "Complete";
    }
    console.log("Status:", taskCard.getAttribute("data-status"));
  }

  if (action === "edit") {
    const titleElement = taskCard.querySelector(".task-title");
    const currentTitle = titleElement.textContent;
    const newTitle = prompt("Edit Task", currentTitle);
    if (newTitle) {
      titleElement.textContent = newTitle;
    }
  }
});

/* ===============================
   ATTRIBUTES VS PROPERTIES DEMO
================================ */

compareBtn.addEventListener("click", () => {
  console.clear();
  console.log("PROPERTY VALUE:");
  console.log(attributeInput.value);
  console.log("ATTRIBUTE VALUE:");
  console.log(attributeInput.getAttribute("value"));

  /*
        Difference:

        input.value
        → Current live value

        input.getAttribute("value")
        → Original HTML attribute

        Example:

        HTML:
        value="Initial Value"

        User types:
        Hello World

        input.value
        => Hello World

        getAttribute("value")
        => Initial Value
    */
});

/* =====================
   THEME TOGGLE
   classList
   dataset
   setAttribute()
====================== */

themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const currentTheme = html.getAttribute("data-theme");
  if (currentTheme === "light") {
    html.setAttribute("data-theme", "dark");
    html.dataset.theme = "dark";
    themeToggle.textContent = "☀️ Light Mode";
  } else {
    html.setAttribute("data-theme", "light");
    html.dataset.theme = "light";
    themeToggle.textContent = "🌙 Dark Mode";
  }
});

/* ====================================
   DOM MANIPULATION METHODS
   append()
   prepend()
   before()
   after()
   replaceWith()
   remove()
===================================== */

const appendBtn = document.getElementById("appendBtn");
const prependBtn = document.getElementById("prependBtn");
const beforeBtn = document.getElementById("beforeBtn");
const afterBtn = document.getElementById("afterBtn");
const replaceBtn = document.getElementById("replaceBtn");
const removeBtn = document.getElementById("removeBtn");
const domDemo = document.getElementById("domDemo");
function createDemoBox(text) {
  const div = document.createElement("div");

  div.className = "demo-box";

  div.textContent = text;

  return div;
}

/* append() */

appendBtn.addEventListener("click", () => {
  domDemo.append(createDemoBox("Appended"));
});

/* prepend() */

prependBtn.addEventListener("click", () => {
  domDemo.prepend(createDemoBox("Prepended"));
});

/* before() */

beforeBtn.addEventListener("click", () => {
  if (!domDemo.firstElementChild) return;

  domDemo.firstElementChild.before(createDemoBox("Before"));
});

/* after() */

afterBtn.addEventListener("click", () => {
  if (!domDemo.lastElementChild) return;

  domDemo.lastElementChild.after(createDemoBox("After"));
});

/* replaceWith() */

replaceBtn.addEventListener("click", () => {
  const target = domDemo.querySelector(".demo-box");

  if (!target) return;

  target.replaceWith(createDemoBox("Replaced"));
});

/* remove() */

removeBtn.addEventListener("click", () => {
  const target = domDemo.lastElementChild;

  if (!target) return;

  target.remove();
});

/* ========================
   EVENT PROPAGATION
======================== */

const grandparent = document.getElementById("grandparent");

const parent = document.getElementById("parent");

const childBtn = document.getElementById("childBtn");

/* ===============================
   EVENT BUBBLING
   Child → Parent → Grandparent
================================ */

childBtn.addEventListener("click", () => {
  console.log("BUBBLING -> Child");
});

parent.addEventListener("click", () => {
  console.log("BUBBLING -> Parent");
});

grandparent.addEventListener("click", () => {
  console.log("BUBBLING -> Grandparent");
});

/* ===============================
   EVENT CAPTURING
   Grandparent → Parent → Child

   Third argument = true
================================= */

grandparent.addEventListener(
  "click",
  () => {
    console.log("CAPTURING -> Grandparent");
  },
  true,
);

parent.addEventListener(
  "click",
  () => {
    console.log("CAPTURING -> Parent");
  },
  true,
);

childBtn.addEventListener(
  "click",
  () => {
    console.log("CAPTURING -> Child");
  },
  true,
);

/*
===========================
EVENT CAPTURING

Grandparent
   ↓
Parent
   ↓
Child

Runs from outermost
towards target element.


EVENT BUBBLING

Child
   ↑
Parent
   ↑
Grandparent

Runs from target element
towards outermost element.

===========================
*/

createTask("Learn DOM Manipulation", "Study");
createTask("Build Task Manager", "Work");
createTask("Practice Event Delegation", "Study");
