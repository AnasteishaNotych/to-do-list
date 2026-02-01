import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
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
  console.log(taskData);
  event.target.reset();
}
