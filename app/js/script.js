

const displayToDo = document.getElementById('displayToDo');
const displayIdeas = document.getElementById('displayIdeas');
const displayDoing = document.getElementById('displayDoing');
const displayDone = document.getElementById('displayDone');


let newCard = document.getElementById("createCard");
let createCard = document.getElementById("newC");
const form = document.getElementById('modal');
const formT = document.getElementById('modalT');
let counter = 0;

createCard.addEventListener('click', create);
newCard.addEventListener('click', newC);
document.getElementById('createTask').addEventListener('click', newT);


function create(){
    createCard.addEventListener('click', document.getElementById("newCard").classList.add('activo'))            
};

function newC(){
    let title = document.createElement('h3');
    let desc = document.createElement('p');
    let newCard = document.createElement("div");
    let newTasks = document.createElement('button');
    let newList = document.createElement('ul');
    let space = document.createElement('hr');

    newTasks.setAttribute('class', 'btnTask');
    newTasks.innerHTML = "+ Tareas";
    newCard.setAttribute("class", "card");
    newList.setAttribute('class', 'task-list');
    title.innerHTML = document.getElementById("nameCard").value;
    desc.innerHTML = document.getElementById("descCard").value;
    
    if(document.getElementById("nameCard").value === ""){
        document.getElementById("errorTit").style.display = 'flex';
        return;
    }else{
        newCard.setAttribute('id', "tarjeta_" + counter++);
        newCard.appendChild(title);
        newCard.appendChild(desc);
        newCard.appendChild(space);
        newCard.appendChild(newList);
        newCard.appendChild(newTasks);
        displayIdeas.appendChild(newCard);
        document.getElementById("newCard").classList.remove('activo');  
        
        newTasks.addEventListener('click', addT);
        
        
    }
    form.reset();
}

let actCard = null;

function addT(e){
    actCard = e.target.closest('.card');
    document.getElementById("newTask").classList.add('activo');            
}


function newT(){
    if(!actCard) return;
    let nameT = document.getElementById('nameTask').value;
    if("content" in document.createElement("template")){
        let temp = document.querySelector('#taskList');
        let clone = temp.content.cloneNode(true);
        clone.querySelector('.name-task').textContent = nameT;

        actCard.querySelector('.task-list').appendChild(clone);
    }
    document.getElementById('newTask').classList.remove('activo');
    formT.reset();
    actCard = null;
}




/*createTask.addEventListener("click", function(e){
    e.preventDefault();
    document.getElementById("newTask").classList.add('activo');            
});*/

/*newTask.addEventListener("click", function(e){
    e.preventDefault();
    let title = document.createElement('h3');
    let desc = document.createElement('p');
    let newCard = document.createElement("div");
    let newTasks = document.createElement('button');

    newTasks.setAttribute('id', 'btnTask');
    newTasks.innerHTML = "+ Tareas";
    newCard.setAttribute("class", "task");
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

        let btnTask = document.getElementById('btnTask');
        btnTask.addEventListener('click', function(e){
            
            console.log("hola");
        })
            
    }
    form.reset();

        
});*/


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
    el.classList.remove(...Object.values(stateClass));
    el.classList.add(stateClass[target.id]);
});
