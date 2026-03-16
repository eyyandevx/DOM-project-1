let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addTask");
let taskList = document.querySelector("#taskList");

let total = document.querySelector("#total");
let completed = document.querySelector("#completed");

let clearBtn = document.querySelector("#clearAll");

let totalTasks = 0;
let completedTasks = 0;


function updateStats(){
    total.textContent = totalTasks;
    completed.textContent = completedTasks;
}


function addTask(){

    let text = taskInput.value.trim();

    if(text === "") return;

    let li = document.createElement("li");

    li.textContent = text;

    let del = document.createElement("button");
    del.textContent = "X";
    del.classList.add("delete");

    li.appendChild(del);

    taskList.appendChild(li);

    totalTasks++;
    updateStats();

    taskInput.value = "";


    li.addEventListener("click", function(e){

        if(e.target === del) return;

        li.classList.toggle("completed");

        if(li.classList.contains("completed")){
            completedTasks++;
        }else{
            completedTasks--;
        }

        updateStats();

    });


    del.addEventListener("click", function(){

        li.remove();
        totalTasks--;

        if(li.classList.contains("completed")){
            completedTasks--;
        }

        updateStats();

    });

}


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        addTask();
    }

});


clearBtn.addEventListener("click", function(){

    taskList.innerHTML = "";
    totalTasks = 0;
    completedTasks = 0;

    updateStats();

});