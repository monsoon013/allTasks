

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
    newCard.setAttribute("class", "task task-idea");
    title.innerHTML = document.getElementById("nameTask").value;
    desc.innerHTML = document.getElementById("descTask").value;
    
    if(document.getElementById("nameTask").value === ""){
        document.getElementById("errorTit").style.display = 'flex';
        return;
    }else{
        newCard.setAttribute('id', "tarjeta_" + counter++);
        newCard.appendChild(title);
        newCard.appendChild(desc);
        displayIdeas.appendChild(newCard);
        document.getElementById("newTask").classList.remove('activo');
        
    }
    form.reset();
        
});


const stateClass = {
    idea: 'task-idea',
    todo: 'task-todo',
    doing: 'task-doing',
    done: 'task-done'
};

console.log([
    document.getElementById('displayIdeas'),
    document.getElementById('displayToDo'),
    document.getElementById('displayDoing'),
    document.getElementById('displayDone')
]);


const drake = dragula([
    document.getElementById('displayIdeas'),
    document.getElementById('displayToDo'),
    document.getElementById('displayDoing'),
    document.getElementById('displayDone')
]);

drake.on('drop', (el,target) =>{
    el.classList.remove(...Object.values(stateClass));
    el.classList.add(clases[target.id]);
});


