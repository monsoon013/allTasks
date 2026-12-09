const displayToDo = document.getElementById('displayToDo');
const displayIdeas = document.getElementById('displayIdeas');
const displayDoing = document.getElementById('displayDoing');
const displayDone = document.getElementById('displayDone');


const estados = {
    idea: displayIdeas,
    todo: displayToDo,
    doing: displayDoing,
    done: displayDone
};


let btnConfirmar = document.getElementById("createCard");
let btnAbrir = document.getElementById("newC");
const form = document.getElementById('modal');
const formT = document.getElementById('modalT');
//let counter = 0;


async function api(accion, metodo='GET', cuerpo, id){
    let url = `api/cards.php?accion=${accion}`;
    if(id) url += `&id=${id}`;
    const res = await fetch(url,{
        method: metodo,
        headers: {'Content-Type':'application/json'},
        body:cuerpo ? JSON.stringify(cuerpo):undefined
    });

    if(res.status===401){
        window.location.href = 'login.php';
        return;
    }

    const datos = await res.json();
    if(!res.ok)throw new Error(datos.error || 'Error en la petición');
    return datos;
}


btnConfirmar.addEventListener('click', create);
btnAbrir.addEventListener('click', newC);
document.getElementById('createTask').addEventListener('click', newT);


function create(){
    document.getElementById("newCard").classList.add('activo');            
};



//separar funciones de backend y front
function displayTask(list, task){
    let temp = document.querySelector('#taskList');
    let clone = temp.content.cloneNode(true);
    clone.querySelector('.name-task').textContent = task.name;
    list.appendChild(clone);

}
function displayCard(tarjeta){
    const card = document.createElement('div');
    card.setAttribute("class", "card");
    card.dataset.id = tarjeta._id;
    const title = document.createElement('h3');
    title.textContent = tarjeta.title;
    const desc = document.createElement('p');
    desc.textContent = tarjeta.desc;
    const list = document.createElement('ul');
    list.className = 'task-list';

    const btnTasks = document.createElement('a');
    btnTasks.className='btnTask';
    btnTasks.textContent='+ Tareas';
    btnTasks.addEventListener('click', addT);

    card.append(title,desc, document.createElement('hr'), list, btnTasks);

    tarjeta.tasks.forEach(t=> displayTask(list, t));

    estados[tarjeta.state].appendChild(card);

}


async function newC(){ //2026.12.09 -> Modificado para separar el back del front en diferentes funciones
    const title = document.getElementById('nameCard').value.trim();
    const desc = document.getElementById('descCard').value;
    if(title === ''){
        document.getElementById('errorTit').style.display = 'flex';
        return;
    }
    try{
        const card = await api('create', 'POST', {title, desc});
        displayCard(card);
        document.getElementById('errorTit').style.display = 'none';
        document.getElementById('nameCard').classList.remove('activo');
        form.reset();
    }catch(duendeTarjetero){
        console.error(duendeTarjetero);
    }
}

let actCard = null;

function addT(e){
    actCard = e.target.closest('.card');
    document.getElementById("newTask").classList.add('activo');            
}


async function newT(){
    if(!actCard) return;
    const card = actCard;
    const name = document.getElementById('nameTask').value.trim();
    if(name === '')return;

    try{
        const task = await api ('task', 'POST', {name}, card.dataset.id);
        displayTask(card.querySelector('.task-list'), task);
        document.getElementById('newTask').classList.remove('activo');
        formT.reset();
        actCard = null;
    }catch(duendeDeLasTareas){
        console.error(duendeDeLasTareas)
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

const statusCol = Object.fromEntries(
    Object.entries(estados).map(([estado,columna])=> [columna.id, estado])
);




const drake = dragula(Object.values(estados));

let origin = null;

drake.on('drag', (el,source) => {
    origin = {source, next: el.nextElementSibling};
});

drake.on('drop', async(el,target, source) =>{
    if(target === source) return; //solo reordena en el caso de que sea en el mismo estado
    const back = origin; //copia local
    try{
        await api('state', 'POST', {state: statusCol[target.id]}, el.dataset.id);
    }catch(duendeDrake){
        console.error(duendeDrake);
        back.source.insertBefore(el, back.next); //se devuelve al sitio en caso de error
    }
});



