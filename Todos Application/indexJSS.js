function getAllLists() {
    let stored = localStorage.getItem("todoLists");
    return stored ? JSON.parse(stored) : [];
}

function saveAllLists(lists) {
    localStorage.setItem("todoLists", JSON.stringify(lists));
}

function createListElement(list) {
    let li = document.createElement("li");
    li.classList.add("todo-item-container", "d-flex", "justify-content-between", "align-items-center");

    let link = document.createElement("a");
    link.href = `todo.html?listId=${encodeURIComponent(list.id)}`;
    link.textContent = list.name;
    link.style.fontSize = "18px";
    link.style.textDecoration = "none";
    link.style.flex = "1";

    let deleteBtn = document.createElement("i");
    deleteBtn.classList.add("far", "fa-trash-alt", "delete-icon");
    deleteBtn.style.cursor = "pointer";
    deleteBtn.onclick = function() {
        let lists = getAllLists().filter(l => l.id !== list.id);
        saveAllLists(lists);
        li.remove();
    };

    li.appendChild(link);
    li.appendChild(deleteBtn);
    document.getElementById("listsContainer").appendChild(li);
}

document.getElementById("addListButton").onclick = function() {
    let name = document.getElementById("listNameInput").value.trim();
    if (name === "") {
        alert("Please enter a list name");
        return;
    }

    let lists = getAllLists();
    let newList = {
        id: name.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now(),
        name: name,
        tasks: [] // start blank
    };
    lists.push(newList);
    saveAllLists(lists);

    createListElement(newList);

    document.getElementById("listNameInput").value = "";
};


// Load existing lists on page load
window.onload = function() {
    let lists = getAllLists();
    lists.forEach(createListElement);
};