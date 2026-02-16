const inputBox = document.getElementById("input-box");
const listContainer = document.getElementsById("list-container");

function addTask() {
    const task = inputBox.value;
    if (!task) {
        alert("No task wrtitten!!")
        return;
    }
    listContainer.innerHTML = `
    <label>
    <input type="checkbox">
    <span>${task}</span>
    </label>
    `
    listContainer.appendChild(li);
    inputBox.value = "";
}