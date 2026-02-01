import { refs } from './refs';
export function renderTasks(tasksArray) {
  const markup = tasksArray
    .map(
      ({
        taskName,
        taskDescription,
        id,
      }) => `<li class="task-list-item" data-id="${id}">
    <button class="task-list-item-btn">Delete</button>
    <h3>${taskName}</h3>
    <p>${taskDescription}</p>
</li>`
    )
    .join('');
  refs.tasksList.innerHTML = markup;
}
