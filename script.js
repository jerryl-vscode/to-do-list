const input = document.getElementById("text");
const button = document.getElementById("submit");
const list = document.querySelector("ul");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(task) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.onchange = () => {
        checkbox.disabled = true;
        tasks = tasks.filter(t => t !== task);
        save();
        setTimeout(() => li.remove(), 750);
    };

    li.append(checkbox, " " + task.text);
    list.append(li);
}

// show saved tasks when the page opens
tasks.forEach(addTask);

button.disabled = true;
input.oninput = () => button.disabled = input.value.length === 0;

document.querySelector("form").onsubmit = () => {
    const task = { text: input.value };
    tasks.push(task);
    save();
    addTask(task);

    input.value = "";
    button.disabled = true;
    return false;
};

document.getElementById("clear").onclick = () => {
    tasks = [];
    save();
    list.innerHTML = "";
};

const themeSwitch = document.getElementById("theme");

function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeSwitch.checked = dark;
}

setTheme(localStorage.getItem("theme") === "dark");

themeSwitch.onchange = () => {
    setTheme(themeSwitch.checked);
    localStorage.setItem("theme", themeSwitch.checked ? "dark" : "light");
};