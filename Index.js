function addTask()  { 
 // get input value
 let input = document. getElementById("taskInput");
 let taskText = input. value;
 
// check if empty
if(taskText === "") {
 alert("please enter a task");
return;
 }

// create list item
let li = document .createElement("li");
li.textContent = taskText;

// create delete button
let deleteBtn = document .createElement("button");
deleteBtn. textContent = "Delete";

//delete function
deleteBtn. onclick = function () {
    li.remove()
};

// add button to list item
li. appendChild(deleteBtn);

// add list item to the list
document.getElementById("taskList"). appendChild(li);

// clear input
Input .value = "";
 }