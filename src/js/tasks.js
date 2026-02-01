import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { renderTasks } from './render-tasks';
import {
  getLocalStorage,
  saveLocalStorage,
  TASKS_LS_KEY,
} from './local-storage-api';
import { nanoid } from 'nanoid/non-secure';
let tasksArray = getLocalStorage(TASKS_LS_KEY) ?? [];
export function handleForm(event) {
  event.preventDefault();
  const title = event.target.elements.taskName.value.trim();
  const descr = event.target.elements.taskDescription.value.trim();
  if (title === '' && descr === '') {
    iziToast.warning({
      message: "Fields can't be empty. Please enter your data",
    });
    return;
  }
  const taskData = {
    id: nanoid(),
    taskName: title,
    taskDescription: descr,
  };
  addTask(taskData);
  event.target.reset();
}

function addTask(taskData) {
  tasksArray.push(taskData);
  renderTasks(tasksArray);
  saveLocalStorage(TASKS_LS_KEY, tasksArray);
}

export function initTasks() {
  renderTasks(tasksArray);
}

export function onDeleteBtnClick(event) {
  if (event.target.nodeName !== 'BUTTON') {
    return;
  }
  const getItem = event.target.closest('li').dataset.id;
  tasksArray = tasksArray.filter(element => element.id !== getItem);
  renderTasks(tasksArray);
  saveLocalStorage(TASKS_LS_KEY, tasksArray);
}
