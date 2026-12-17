let items = [
  'Сделать проектную работу',
  'Полить цветы',
  'Пройти туториал по Реакту',
  'Сделать фронт для своего проекта',
  'Прогуляться по улице в солнечный день',
  'Помыть посуду',
];

const storageKey = 'tasks';
const listElement = document.querySelector('.to-do__list');
const formElement = document.querySelector('.to-do__form');
const inputElement = document.querySelector('.to-do__input');
const itemTemplate = document.querySelector('#to-do__item-template')
  .content.querySelector('.to-do__item');

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);
  if (savedTasks === null) {
    return items;
  }

  try {
    const tasks = JSON.parse(savedTasks);
    if (Array.isArray(tasks) && tasks.every(task => typeof task === 'string')) {
      return tasks;
    }
  } catch {
    // Если сохранённые данные повреждены, покажем исходный список.
  }

  return items;
}

function createItem(item) {
  const clone = itemTemplate.cloneNode(true);
  const textElement = clone.querySelector('.to-do__item-text');
  const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
  const duplicateButton = clone.querySelector('.to-do__item-button_type_duplicate');
  const editButton = clone.querySelector('.to-do__item-button_type_edit');

  textElement.textContent = item;
  let previousText = item;

  deleteButton.addEventListener('click', () => {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  duplicateButton.addEventListener('click', () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    saveTasks(getTasksFromDOM());
  });

  editButton.addEventListener('click', () => {
    previousText = textElement.textContent;
    textElement.setAttribute('contenteditable', 'true');
    textElement.focus();
  });

  textElement.addEventListener('blur', () => {
    if (!textElement.isContentEditable) {
      return;
    }

    textElement.setAttribute('contenteditable', 'false');
    textElement.textContent = textElement.textContent.trim() || previousText;
    saveTasks(getTasksFromDOM());
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll('.to-do__item-text');
  const tasks = [];
  itemsNamesElements.forEach(element => {
    tasks.push(element.textContent);
  });
  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function handleSubmit(event) {
  event.preventDefault();

  const task = inputElement.value.trim();
  if (!task) {
    return;
  }

  listElement.prepend(createItem(task));
  items = getTasksFromDOM();
  saveTasks(items);
  inputElement.value = '';
}

formElement.addEventListener('submit', handleSubmit);

items = loadTasks();
items.forEach(item => {
  listElement.append(createItem(item));
});
