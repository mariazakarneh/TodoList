const addBtn = document.getElementById("add-btn");
const input = document.getElementById("addItem");
const ul = document.getElementById("todo-list");
const clearBtn = document.getElementById("clear-btn");
const filterBtns = document.querySelectorAll(".filter-btn");

function addTask() {
    const task = input.value.trim();
    if (task !== "") {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>${task}</span>
            <div class="buttons">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Completed</button>
                <button class="remove-btn">Remove</button>
            </div>
        `;

        const span = li.querySelector("span");
        const editBtn = li.querySelector(".edit-btn");
        const deleteBtn = li.querySelector(".delete-btn");
        const removeBtn = li.querySelector(".remove-btn");

        // ✅ Mark task as done
        deleteBtn.addEventListener("click", () => {
            span.classList.add("deleted");
            applyFilter();
        });

        // 🗑 Remove task completely
        removeBtn.addEventListener("click", () => {
            li.remove();
        });

        // ✏️ Inline edit feature
        editBtn.addEventListener("click", () => {
            if (!span.isContentEditable) {
                // --- Start editing ---
                const originalText = span.textContent.trim();
                span.contentEditable = "true";
                span.classList.add("editing");
                span.focus();

                // Hide other buttons
                editBtn.style.display = "none";
                deleteBtn.style.display = "none";
                removeBtn.style.display = "none";

                // Create Save + Cancel buttons
                const saveBtn = document.createElement("button");
                saveBtn.textContent = "Save";
                saveBtn.classList.add("save-btn");

                const cancelBtn = document.createElement("button");
                cancelBtn.textContent = "Cancel";
                cancelBtn.classList.add("cancel-btn", "delete-btn"); // 👈 add same style as Completed button

                li.querySelector(".buttons").appendChild(saveBtn);
                li.querySelector(".buttons").appendChild(cancelBtn);

                // 💾 Save changes
                saveBtn.addEventListener("click", () => {
                    span.textContent = span.textContent.trim();
                    exitEditMode();
                });

                // ❌ Cancel editing
                cancelBtn.addEventListener("click", () => {
                    span.textContent = originalText;
                    exitEditMode();
                });

                // Allow Enter to save
                span.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        saveBtn.click();
                    }
                }, { once: true });

                // 🧹 Helper to restore default buttons
                function exitEditMode() {
                    span.contentEditable = "false";
                    span.classList.remove("editing");
                    saveBtn.remove();
                    cancelBtn.remove();
                    editBtn.style.display = "inline-block";
                    deleteBtn.style.display = "inline-block";
                    removeBtn.style.display = "inline-block";
                }
            }
        });

        ul.appendChild(li);
        input.value = "";
        applyFilter();
    } else {
        showPopup("Please enter a task!");
    }
}


addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        addTask();
    }
});

clearBtn.addEventListener("click", () => {
    ul.innerHTML = "";
});

function showPopup(message) {
    const popup = document.getElementById("popup");
    popup.textContent = message;
    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 2000);
}

let currentFilter = "";

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        applyFilter();
    });
});

function applyFilter() {
    const tasks = ul.querySelectorAll("li");
    tasks.forEach(task => {
        const span = task.querySelector("span");
        const isDone = span.classList.contains("deleted");

        if (currentFilter === "all") {
            task.style.display = "flex";
        } else if (currentFilter === "pending" && isDone) {
            task.style.display = "none";
        } else if (currentFilter === "done" && !isDone) {
            task.style.display = "none";
        } else {
            task.style.display = "flex";
        }
    });
}
