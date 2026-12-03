const displaytToDo = document.getElementById('displayToDo');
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
    let title = document.createElement('h3');
    let desc = document.createElement('p');
    let newCard = document.createElement("div");
    newCard.setAttribute("class", "task");
    
    newTask.addEventListener("click", function(e){
        e.preventDefault();
        title.innerHTML = document.getElementById("nameTask").value;
        desc.innerHTML = document.getElementById("descTask").value;
        newCard.setAttribute('id', "tarjeta_" + counter++);

        if(title.trim() === "" || desc.trim() === ""){
            document.getElementById("error").style.display = 'flex';
            return;
        }else{
            newCard.appendChild(title);
            newCard.appendChild(desc);
            displayIdeas.appendChild(newCard);
            document.getElementById("newTask").classList.remove('activo');
            
        }
        
    })
    form.reset();
        
});


