let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function displayTasks(){

let list=document.getElementById("taskList");

list.innerHTML="";


tasks.forEach((task,index)=>{


let li=document.createElement("li");


li.innerHTML=

`
<span onclick="completeTask(${index})"
class="${task.completed?'completed':''}">

${task.text}

</span>


<button onclick="deleteTask(${index})">
Delete
</button>

`;


list.appendChild(li);



});


}



function addTask(){


let input=document.getElementById("taskInput");


if(input.value==="")
return;


tasks.push({

text:input.value,

completed:false

});


save();


input.value="";


}



function deleteTask(index){

tasks.splice(index,1);

save();

}



function completeTask(index){

tasks[index].completed =
!tasks[index].completed;


save();


}



function save(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);


displayTasks();

}



displayTasks();