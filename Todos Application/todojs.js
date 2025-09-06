let todoItemsContainer=document.getElementById('todoItemsContainer');
let addTodoButton=document.getElementById("addTodoButton");
let saveButton=document.getElementById("saveTodoButton");

const urlParams = new URLSearchParams(window.location.search);
const listId = urlParams.get("listId");

function getTodoList(){
    let allLists = JSON.parse(localStorage.getItem("todoLists")) || [];
    let currentList = allLists.find(l => l.id === listId);
    if (!currentList) {
        alert("List not found!");
        window.location.href = "index.html";
        return { id: listId, name: "", tasks: [] };
    }
    return currentList;
}

let currentList=getTodoList();
let listName=currentList.name;
let todoList=currentList.tasks;
let todoCount=todoList.length;

let listHeading=document.getElementById("list-heading");
listHeading.textContent=listName;

saveButton.onclick=function(){
    let allLists = JSON.parse(localStorage.getItem("todoLists")) || [];
    let index = allLists.findIndex(l => l.id === listId);
    if (index !== -1) {
        allLists[index].tasks = todoList;
        localStorage.setItem("todoLists", JSON.stringify(allLists));
    }
};

function onToDoStatusChange(labelId, todoId){
    let labelElement=document.getElementById(labelId);
    labelElement.classList.toggle("checked");
    
    let todoIndex=todoList.findIndex(function(eachTodo){
        if("todo"+eachTodo.uniqueNo===todoId){
            return true;
        } else{
            return false;
        }
    });
    let todoObject=todoList[todoIndex];
    if(todoObject.checked===true){
        todoObject.checked=false;
    } else{
        todoObject.checked=true;
    }
}

function deleteTodoItem(todoId){
    let todoElement=document.getElementById(todoId);
    todoItemsContainer.removeChild(todoElement);

    let index=todoList.findIndex(function(eachItem){
        if("todo"+eachItem.uniqueNo===todoId){
            return true;
        } else{
            return false;
        }
    });

    todoList.splice(index,1);
}

function createTodoItem(todo){
    let checkBoxId="checkBox"+todo.uniqueNo;
    let labelId="label"+todo.uniqueNo;
    let todoId="todo"+todo.uniqueNo;

    let todoElement=document.createElement('li');
    todoElement.classList.add('todo-item-container', 'd-flex', 'flex-row');
    todoElement.id=todoId;
    todoItemsContainer.appendChild(todoElement);

    let inputElement=document.createElement('input');
    inputElement.type='checkbox';
    inputElement.id=checkBoxId;
    inputElement.classList.add('checkbox-input');
    todoElement.appendChild(inputElement);
    inputElement.checked=todo.checked;
    inputElement.onclick=function(){
        onToDoStatusChange(labelId, todoId);
    }

    let labelContainer=document.createElement('div');
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);

    let label=document.createElement("p");
    label.setAttribute("for", checkBoxId);
    label.id=labelId;
    label.classList.add("checkbox-label");
    label.textContent=todo.text;
    if(todo.checked===true){
        label.classList.add("checked");
    }
    labelContainer.appendChild(label);

    let deleteContainer=document.createElement('div');
    deleteContainer.classList.add('delete-icon-container');
    labelContainer.appendChild(deleteContainer);

    deleteContainer.onclick=function(){
        deleteTodoItem(todoId);
    }

    let deleteIcon=document.createElement('i');
    deleteIcon.classList.add('delete-icon', 'far', 'fa-trash-alt');
    deleteContainer.appendChild(deleteIcon);
}

for(let todo of todoList){
    createTodoItem(todo);
}

function onAddTodo(){
    let inputElement=document.getElementById("todoUserInput");
    let inputElementValue=inputElement.value;

    if(inputElementValue===""){
        alert("Enter Valid Text");
        return;
    }
    todoCount=todoCount+1;
    let todo={
        text:inputElementValue,
        uniqueNo:todoCount,
        checked:false
    };
    todoList.push(todo);
    createTodoItem(todo);

    inputElement.value="";
}

addTodoButton.onclick=function(){
    onAddTodo();
}

console.log(todoItemsContainer);
