const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {

    const task = taskInput.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${task}</span>

        <div class="actions">
            <button class="edit-btn" onclick="editTask(this)">
                Edit
            </button>

            <button class="delete-btn" onclick="deleteTask(this)">
                Delete
            </button>
        </div>
    `;

    taskList.appendChild(li);

    taskInput.value = "";
}

function deleteTask(button){
    button.parentElement.parentElement.remove();
}

function editTask(button){

    const taskText =
    button.parentElement.previousElementSibling;

    const newTask =
    prompt("Edit Task", taskText.textContent);

    if(newTask !== null && newTask.trim() !== ""){
        taskText.textContent = newTask;
    }
}