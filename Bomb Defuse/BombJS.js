let timerEl=document.getElementById("timer");
let countdown=10;

let intervalId=setInterval(function(){
    countdown=countdown-1;
    timerEl.textContent=countdown;

    if(countdown===0){
        timerEl.textContent="BOOM";
        clearInterval(intervalId);
    }
},1000);

let defuserEl=document.getElementById("defuser");
defuserEl.addEventListener("keydown",function(event){
    let inputText=defuserEl.value;
    if(event.key==="Enter" && inputText==="defuse" && countdown!==0){
        clearInterval(intervalId);
        timerEl.textContent="Saved";
    }
})