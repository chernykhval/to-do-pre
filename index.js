let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const tasksStorageKey = "to-do-tasks";

function loadTasks() {
  const savedTasks = localStorage.getItem(tasksStorageKey);
  return savedTasks === null ? items : JSON.parse(savedTasks);
}

function createItem(item) {
  const template = document.getElementById("to-do__item-template");
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();

    const tasks = getTasksFromDOM();
    saveTasks(tasks);
  });

  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);

    const tasks = getTasksFromDOM();
    saveTasks(tasks);
  });

  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");

    const tasks = getTasksFromDOM();
    saveTasks(tasks);
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach((textElement) => {
    tasks.push(textElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(tasksStorageKey, JSON.stringify(tasks));
}

function handleFormSubmit(event) {
  event.preventDefault();

  const item = inputElement.value;
  listElement.prepend(createItem(item));

  items = getTasksFromDOM();
  saveTasks(items);
  inputElement.value = "";
}

formElement.addEventListener("submit", handleFormSubmit);

items = loadTasks();
items.forEach((item) => {
  listElement.append(createItem(item));
});
