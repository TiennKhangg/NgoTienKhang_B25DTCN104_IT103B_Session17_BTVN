//bài 1
let todos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa", done: false },
    { id: 5, task: "Mua phong bao lì xì", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

let list = document.getElementById("todo-list");
function renderTodos(data) {
    list.innerHTML = "";
//bài 2
    data.forEach(todo => {
        let li = document.createElement("li");
        li.className = `todo-item ${todo.done ? "done" : ""}`;

        li.innerHTML = `
            <span class="task">
                <button class="check-btn"></button>
                <span class="task-name">🌸 ${todo.task} </span>
                <button onclick="deleteTask(${todo.id})">🗑️</button>
                </span>
            `;

        let btn = li.querySelector(".check-btn");
        btn.addEventListener("click", function () {
            todo.done = !todo.done;

            localStorage.setItem("myTodos", JSON.stringify(todos));

            renderTodos(todos);
        });

        list.appendChild(li);
    });
};

window.onload = function () {
    renderTodos(todos);
    if (!localStorage.getItem("myTodos")) {
        localStorage.setItem("myTodos", JSON.stringify(todos));
        console.log("Đã lưu todos vào localStorage");
    }

};

//bài 3
function addTodo() {
    let newTodo = document.getElementById("addButton").value.trim();
    let newTask = {
        id: Date.now(),
        task: newTodo,
        done: false
    };
    todos.push(newTask);
    localStorage.setItem("myTodos", JSON.stringify(todos));
    renderTodos(todos);
};

//bài 4:
function deleteTask(id) {
    todos = todos.filter(todo => todo.id !== id);
    localStorage.setItem("myTodo", JSON.stringify(todos))
    renderTodos(todos);

};
// bài 5
function updateTask(){
    alert("Chức năng khó quá developer chưa phát triển được")
};

function deleteAll(){
    todos = [];
    localStorage.setItem("myTodo", JSON.stringify(todos));
    renderTodos(todos);
}
