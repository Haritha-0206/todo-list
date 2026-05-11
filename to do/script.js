function addTask() {

  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  // Current Date & Time
  let now = new Date();

  let date = now.toLocaleDateString();
  let time = now.toLocaleTimeString();

  // Create List Item
  let li = document.createElement("li");

  li.innerHTML = `
    <div>
      <span onclick="toggleTask(this)">
        ${taskText}
      </span>

      <br>

      <small>
        Added on: ${date} ${time}
      </small>
    </div>

    <button class="delete-btn" onclick="deleteTask(this)">
      Delete
    </button>
  `;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

// Delete Task
function deleteTask(button){
  button.parentElement.remove();
}

// Complete Task
function toggleTask(task){
  task.parentElement.parentElement.classList.toggle("completed");
}