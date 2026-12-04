

const displayToDo = document.getElementById('displayToDo');
const displayIdeas = document.getElementById('displayIdeas');
const displayDoing = document.getElementById('displayDoing');
const displayDone = document.getElementById('displayDone');


let newCard = document.getElementById("createCard");
let createCard = document.getElementById("newC");
const form = document.getElementById('modal');
let counter = 0;

createCard.addEventListener('click', create);
newCard.addEventListener('click', newC);


function create(){
    createCard.addEventListener('click', document.getElementById("newCard").classList.add('activo'))            
};

function newC(){
    let title = document.createElement('h3');
    let desc = document.createElement('p');
    let newCard = document.createElement("div");
    let newTasks = document.createElement('button');
    let newList = document.createElement('ul');

    newTasks.setAttribute('id', 'btnTask');
    newTasks.innerHTML = "+ Tareas";
    newCard.setAttribute("class", "card");
    newList.setAttribute('id', 'tList');
    title.innerHTML = document.getElementById("nameCard").value;
    desc.innerHTML = document.getElementById("descCard").value;
    
    if(document.getElementById("nameCard").value === ""){
        document.getElementById("errorTit").style.display = 'flex';
        return;
    }else{
        newCard.setAttribute('id', "tarjeta_" + counter++);
        newCard.appendChild(title);
        newCard.appendChild(desc);
        newCard.appendChild(newList);
        newCard.appendChild(newTasks);
        displayIdeas.appendChild(newCard);
        document.getElementById("newCard").classList.remove('activo');  
        
        newTasks.addEventListener('click', addT);
        let createT = document.getElementById('createTask');
        createT.addEventListener('click', newT);
        
        
    }
    form.reset();
}

function addT(e){
    e.target.closest('.card');
    document.getElementById("newTask").classList.add('activo');            
}

function newT(){
    let nameT = document.getElementById('nameTask').value;
    if("content" in document.createElement("template")){
        let list = document.querySelector('#taskList'),
            uls = list.content.querySelectorAll('.name-task');
        console.log(nameT);
        uls.textContent = nameT;
        let lis = document.querySelector('#tList');
        let clone = document.importNode(list.content, true);
        lis.appendChild(clone);
        
    }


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
