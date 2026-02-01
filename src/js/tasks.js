import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { renderTasks } from './render-tasks';
import { saveLocalStorage, TASKS_LS_KEY } from './local-storage-api';
const tasksArray = [];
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
    taskName: title,
    taskDescription: descr,
  };
  addTask(taskData);
  event.target.reset();
}

function addTask(taskData) {
  tasksArray.push(taskData);
  renderTasks(tasksArray);
  const localStorageData = saveLocalStorage(TASKS_LS_KEY, tasksArray);
}
