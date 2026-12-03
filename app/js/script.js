const displaytToDo = document.getElementById('displayToDo');
const displayIdeas = document.getElementById('displayIdeas');
const displayDoing = document.getElementById('displayDoing');
const displayDone = document.getElementById('displayDone');

let newTask = document.getElementById("createCard");
let createTask = document.getElementById("createTask");
const form = document.getElementById('modal');

createTask.addEventListener("click", function(){
    document.getElementById("newTask").classList.add('activo');
    let title = document.createElement('h3');
    title.innerHTML = document.getElementById("nameTask").value;
    let desc = document.createElement('p');
    desc.innerHTML = document.getElementById("descTask").value;
    let newCard = document.createElement("div");
    newTask.addEventListener("click", function(e){
        e.preventDefault();
        form.reset();
        if(title === "" || desc === ""){
            document.getElementById("error").style.visibility = 'visible';
        }else{
                newCard.setAttribute("class", "task");
                newCard.appendChild(title);
                newCard.appendChild(desc);
                displayIdeas.appendChild(newCard);
                document.getElementById("newTask").classList.remove('activo');
            
        }
    })
        
});


