const inputName = document.getElementById("inputName");
const inputEmail = document.getElementById("inputEmail");
const btnSend = document.getElementById("btnForm");
const title = document.getElementById("title");

function showName(){
    console.log(inputName.value);
}

function click(){
    console.log("Click")
}

title.addEventListener("mouseenter", click);
btnSend.addEventListener("click", showName);