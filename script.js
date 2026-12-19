// Array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Show tasks when page loads
showTasks();

// Button Event
document.getElementById("addBtn").addEventListener("click", addTask);

// Add Task
function addTask(){

    let task = document.getElementById("task").value;

    if(task == ""){
        alert("Enter Task");
        return;
    }

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("task").value = "";

    showTasks();
}

// Show Tasks
function showTasks(){

    let list = document.getElementById("list");

    list.innerHTML = "";

    for(let i=0; i<tasks.length; i++){

        list.innerHTML += `
        <li class="list-group-item d-flex justify-content-between align-items-center">
            <span>${tasks[i]}</span>

            <button class="btn btn-danger btn-sm"
            onclick="deleteTask(${i})">
            Delete
            </button>
            </li>
            `;
    }

}

// Delete Task
function deleteTask(index){

    tasks.splice(index,1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks();

}