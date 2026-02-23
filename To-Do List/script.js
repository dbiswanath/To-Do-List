document.addEventListener("DOMContentLoaded", function () {
    loadTasks("personal");
    loadTasks("professional");
    setupTabs();
});


const clickBtn = (type) => {

    let input = document.querySelector(`.${type}-input`);
    let inputText = input.value.trim();

    if (inputText === "") {
        alert("Enter The Valid Things ....");
        return;
    }

    createTask(type, inputText, false);
    input.value = "";
    saveTasks(type);
};


function createTask(type, text, completed) {

    let containerMain = document.querySelector(`.${type}-main`);
    let container = document.querySelector(`.${type}-container`);
    let clear_div = container.querySelector(".clear-div");

    container.style.display = "block";
    clear_div.style.display = "block";

    let input_div = document.createElement("div");
    input_div.classList.add("div");

    let checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.classList.add("check");
    checkBox.checked = completed;

    let label = document.createElement("label");
    label.classList.add("text");
    label.textContent = text;

    if (completed) {
        label.style.textDecoration = "line-through";
        label.style.opacity = 0.5;
    }

    checkBox.addEventListener("change", function () {
        if (checkBox.checked) {
            label.style.textDecoration = "line-through";
            label.style.opacity = 0.5;
        } else {
            label.style.textDecoration = "none";
            label.style.opacity = 1;
        }
        saveTasks(type);
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", function () {
        input_div.remove();
        checkContainerEmpty(type);
        saveTasks(type);
    });

    let hr = document.createElement("hr");

    input_div.appendChild(checkBox);
    input_div.appendChild(label);
    input_div.appendChild(deleteBtn);
    input_div.appendChild(hr);

    containerMain.appendChild(input_div);

    checkContainerEmpty(type);
}


function saveTasks(type) {

    let containerMain = document.querySelector(`.${type}-main`);
    let tasks = [];

    containerMain.querySelectorAll(".div").forEach(task => {
        let text = task.querySelector(".text").textContent;
        let completed = task.querySelector(".check").checked;
        tasks.push({ text, completed });
    });

    localStorage.setItem(type + "-tasks", JSON.stringify(tasks));
}


function loadTasks(type) {

    let saved = localStorage.getItem(type + "-tasks");
    if (!saved) return;

    let tasks = JSON.parse(saved);

    tasks.forEach(task => {
        createTask(type, task.text, task.completed);
    });
}


function checkContainerEmpty(type) {

    let containerMain = document.querySelector(`.${type}-main`);
    let container = document.querySelector(`.${type}-container`);
    let clear_div = container.querySelector(".clear-div");

    if (containerMain.children.length === 0) {
        container.style.display = "none";
        clear_div.style.display = "none";
    } else {
        container.style.display = "block";
        clear_div.style.display = "block";
    }
}


const clearCompleted = (type) => {

    let containerMain = document.querySelector(`.${type}-main`);
    let tasks = containerMain.querySelectorAll(".div");

    tasks.forEach(task => {
        let checkBox = task.querySelector(".check");
        if (checkBox.checked) {
            task.remove();
        }
    });

    saveTasks(type);
    checkContainerEmpty(type);
};


function setupTabs() {

    const navItems = document.querySelectorAll(".nav-item");
    const underline = document.querySelector(".underline");

    const personalSection = document.querySelector(".personal-section");
    const professionalSection = document.querySelector(".professional-section");

    navItems.forEach((item, index) => {

        item.addEventListener("click", function (e) {
            e.preventDefault();

            navItems.forEach(i => i.classList.remove("active"));
            this.classList.add("active");

            underline.style.left = index * 50 + "%";

            if (index === 0) {
                personalSection.style.display = "block";
                professionalSection.style.display = "none";
            } else {
                personalSection.style.display = "none";
                professionalSection.style.display = "block";
            }
        });

    });
}