

const displayToDo = document.getElementById('displayToDo');
const displayIdeas = document.getElementById('displayIdeas');
const displayDoing = document.getElementById('displayDoing');
const displayDone = document.getElementById('displayDone');


let newTask = document.getElementById("createCard");
let createTask = document.getElementById("createTask");
const form = document.getElementById('modal');
let counter = 0;

createTask.addEventListener("click", function(e){
    e.preventDefault();
    document.getElementById("newTask").classList.add('activo');            
});

newTask.addEventListener("click", function(e){
    console.log("Añadir tarjeta")
    e.preventDefault();
    let title = document.createElement('h3');
    let desc = document.createElement('p');
    let newCard = document.createElement("div");
    let newTasks = document.createElement('button');
    newTasks.setAttribute('id', 'btnTask');
    newTasks.innerHTML = "+ Tareas";
    newCard.setAttribute("class", "task displayIdeas");
    title.innerHTML = document.getElementById("nameTask").value;
    desc.innerHTML = document.getElementById("descTask").value;
    
    if(document.getElementById("nameTask").value === ""){
        document.getElementById("errorTit").style.display = 'flex';
        return;
    }else{
        newCard.setAttribute('id', "tarjeta_" + counter++);
        newCard.appendChild(title);
        newCard.appendChild(desc);
        newCard.appendChild(newTasks);
        displayIdeas.appendChild(newCard);
        document.getElementById("newTask").classList.remove('activo');
        
    }
    form.reset();
        
});


const stateClass = {
    idea: 'displayIdeas',
    todo: 'displayToDo',
    doing: 'displayDoing',
    done: 'displayDone'
};


const drake = dragula([
    document.getElementById('displayIdeas'),
    document.getElementById('displayToDo'),
    document.getElementById('displayDoing'),
    document.getElementById('displayDone')
]);

drake.on('drop', (el,target) =>{
    console.log('drop', target.id);
    el.classList.remove(...Object.values(stateClass));
    el.classList.add(stateClass[target.id]);
});


