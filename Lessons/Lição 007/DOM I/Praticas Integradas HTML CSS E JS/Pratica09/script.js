const taskList = document.getElementById("task-list")
const taskInput = document.getElementById("task-input")
const addTaskBtn = document.getElementById("add-task")


// Renderizar Tarefa
let tasks = []


function renderTask(){
    taskList.innerHTML = ""

    tasks.forEach((task, index)=> {
        const li = document.createElement("li")
        li.classList.add("task")

        li.innerHTML = `${task} <button class = "delete-btn" data-index=${index}>Excluir</button>`

        taskList.append(li)
    })
}

addTaskBtn.addEventListener("click", ()=> {
    const taskName = taskInput.value.trim()

    if(taskName){
        tasks.push(taskName)
        renderTask()
        taskInput.value = ""
    } else{
        alert("Por favor, insira uma tarefa")
    }
})


// Remover tasks

taskList.addEventListener("click", (e)=>{
    if(e.target.classList.contains("delete-btn")){
        const indexTask = e.target.getAttribute("data-index")
        tasks.splice(indexTask, 1)
        renderTask()
    }
})

