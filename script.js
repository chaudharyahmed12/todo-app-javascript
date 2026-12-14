
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
let editingTaskId = null;

let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
let tasks = savedTasks.map(function(task, index) {
    if (typeof task === "string") {
        return {
            id: Date.now() + index,
            text: task,
            completed: false
        };
    }

    return task;
});




function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}





function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

     


        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        li.appendChild(span);

        // Complete button
        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function() {

            task.completed = !task.completed;

            saveTasks();
            displayTasks();

        });

        li.appendChild(completeBtn);

               const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function() {

            editingTaskId = task.id;
            taskInput.value = task.text;
            addBtn.textContent = "Update Task";

        });

        li.appendChild(editBtn);

            const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });
            if (editingTaskId === task.id) {
                editingTaskId = null;
                taskInput.value = "";
                addBtn.textContent = "Add Task";
            }

            saveTasks();
            displayTasks();

        });

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

}

addBtn.addEventListener("click", function() {

    const taskText = taskInput.value.trim();




    if (taskText === "") {
        return;
    }



    if (editingTaskId !== null) {

        const task = tasks.find(function(item) {
            return item.id === editingTaskId;
        });

        if (task) {
            task.text = taskText;
        }

        editingTaskId = null;
        addBtn.textContent = "Add Task";

    } else {



        const newTask = {
            id: Date.now() + Math.random(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);

    }

    saveTasks();
    
    displayTasks();

    taskInput.value = "";

});
displayTasks();






