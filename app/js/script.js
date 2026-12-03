const displaytToDo = document.getElementById('displayToDo');
const displayIdeas = document.getElementById('displayIdeas');
const displayDoing = document.getElementById('displayDoing');
const displayDone = document.getElementById('displayDone');

let newTask = document.getElementById("createCard");
let createTask = document.getElementById("createTask");
createTask.addEventListener("click", function(){
    document.getElementById("newTask").classList.add('activo');
    let title = document.getElementById("nameTask").value;
    let desc = document.getElementById("descTask").value;
    let newCard = document.createElement("div");
    if(title === "" || desc === ""){
        document.getElementsByClassName("error").style.visibility = 'visible';
    }else{
        newTask.addEventListener("click", function(){
            newCard.setAttribute("class", "task")
        }
    }
    
});


