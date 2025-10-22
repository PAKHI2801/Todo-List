document.addEventListener("DOMContentLoaded",()=>{
    const storedTasks=JSON.parse(localStorage.getItem('tasks'))
    if(storedTasks){
        storedTasks.forEach((task)=>tasks.push(task))
        updateTask();
        updateStats();
    }
})
let tasks=[]
const savedTasks=()=>{
    localStorage.setItem('tasks',JSON.stringify(tasks))
}
const addTask=()=>{
    const taskInput=document.getElementById('taskInput')
    const text=taskInput.value.trim()
    if(text)
{
    tasks.push({text:text, completed: false})
    taskInput.value=""
    updateTask();
    updateStats();
    savedTasks();
}}

const toggleTaskComplete=(index)=>{
       tasks[index].completed=!tasks[index].completed
  updateTask();
  updateStats();
  savedTasks();
       console.log({tasks})
}
const deleteTask=(index)=>{
      tasks.splice(index,1)
      updateTask();
      updateStats();
      savedTasks();
}
const editTask=(index)=>{
  const taskInput = document.getElementById('taskInput')
  taskInput.value=tasks[index].text
  tasks.splice(index,1)
  updateTask()
  updateStats();
  savedTasks();
}
const updateStats=()=>{
    const completedTasks=tasks.filter(task=>task.completed).length
    const totalTasks=tasks.length
    const progress=(completedTasks/totalTasks)*100
    const progressBar=document.getElementById('progress')
    progressBar.style.width=`${progress}%`

    document.getElementById('numbers').innerText =
    `${completedTasks} / ${totalTasks}`;
  
    if(completedTasks === 0 && totalTasks === 0){
         document.getElementById('progress').style.width="0%"
    }

    if(tasks.length && completedTasks === totalTasks){
        
       // document.getElementById('progress').style.width="0%"
        blashedConfetti();
    }
}
const updateTask=()=>{
    const taskList=document.querySelector('.task-list')
    taskList.innerHTML=''
    tasks.forEach((task,index)=>{
        const listItem=document.createElement('li')
        listItem.innerHTML=`
        <div class="taskItem">
         <div class="task ${task.completed? 'completed':''}">
         <input type="checkbox" class="checkbox" 
         ${task.completed?'checked':""}
         onclick="toggleTaskCompletion(${index})"/>
         <p>${task.text}</p>
         </div>
         <div class="icon">
          <i class="fa-solid fa-pen-to-square edit-icon"
          onClick="editTask(${index})"></i>
          <i class="fa-solid fa-trash delete-icon"
          onClick="deleteTask(${index})"></i>
         
        </div>
        `
      listItem.addEventListener('change', ()=> toggleTaskComplete(index))
        taskList.append(listItem)
    })
}

document.getElementById('newTask').addEventListener('click',function(e){
    e.preventDefault()
    addTask();
})

const blashedConfetti=()=>{
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}