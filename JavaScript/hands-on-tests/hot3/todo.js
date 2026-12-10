let todos = [
            "Finish homework",
            "Clean my room",
            "Go grocery shopping",
            "Exercise",
            "Read a book"
        ];

        const todoList = document.getElementById("todoList");
        const todoForm = document.getElementById("todoForm");
        const taskInput = document.getElementById("taskInput");
        const message = document.getElementById("message");

        function displayTodos() {

            todoList.innerHTML = "";

            todos.forEach(function(task, index) {

                const li = document.createElement("li");
                li.className = "list-group-item d-flex justify-content-between align-items-center";

                const taskText = document.createElement("span");
                taskText.textContent = task;

                const deleteButton = document.createElement("button");
                deleteButton.textContent = "Remove";
                deleteButton.className = "btn btn-danger btn-sm";

                deleteButton.addEventListener("click", function() {
                    removeTodo(index);
                });

                li.appendChild(taskText);
                li.appendChild(deleteButton);

                todoList.appendChild(li);

            });

        }

        todoForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const newTask = taskInput.value.trim();

            if (newTask === "") {
                message.textContent = "Please enter a task before adding.";
                return;
            }

            todos.push(newTask);

            message.textContent = "";

            taskInput.value = "";

            displayTodos();

        });

        function removeTodo(index) {

            todos.splice(index, 1);

            displayTodos();

        }
        
        displayTodos();