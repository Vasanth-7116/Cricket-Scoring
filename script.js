const SERVER_URL = "http://localhost:8080"

let ballhistory = [];

function addrun(run){
    if(run==='wide'||run==='no ball'){
        return;
    }

    fetch(`${SERVER_URL}/api/add?run=${run}`,{
        method:"PUT",
        headers:{'Content-Type':'application/json'}
    })
    .then(response =>{
        if(!response.ok){
            throw new Error("error");
        }
        return response.json();
    })
    .then(data=>{
        const element = document.getElementById("score");
        ballhistory.push(run);
        element.innerText = data.totalrun;
    })
    .catch(error=>{
        alert(error.message);
    })

}

function undo(){
    const run = ballhistory.pop();
    fetch(`${SERVER_URL}/api/update?run=${run}`,{
        method:"PUT",
        headers:{'Content-Type':'application/json'}
    })
    .then(response =>{
        if(!response.ok){
            throw new Error("error");
        }
        return response.json();
    })
    .then(data=>{
        const element = document.getElementById("score");
        element.innerText = data.totalrun;
    })
    .catch(error=>{
        alert(error.message);
    })

}

function increaseCount() {
    const extra = document.getElementById("extras");
    extra.style.display = "block";
}

const subButtons = document.querySelectorAll(".subbtn");

subButtons.forEach(button => {
    button.addEventListener("click", function () {
        const value = parseInt(button.innerText.replace("+", ""));
        addrun(1+value);
        document.getElementById("extras").style.display = "none";

        // You can also get which extra was clicked
        console.log(button.innerText);
    });
});

function details(){
    const team1 = document.getElementById("team1-name").value;
    const team2 = document.getElementById("team2-name").value;
    const overs = document.getElementById("overs").value;
    const battingteam = document.getElementById("battingteam").value;
    
    fetch(`${SERVER_URL}/api/matches`,{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({team1,team2,overs,battingteam})
    })
    .then(response =>{
        if(!response.ok){
            throw new Error("error");
        }
        return response.json();
    })
    .then(data => {
        localStorage.setItem("battingTeam", battingteam);
        window.location.href = "runs.html";
    })
    .catch(error=>{
        alert(error.message);
    })
}

window.onload = function () {
    const s = document.getElementById("score");
    if(s){
        fetch(`${SERVER_URL}/api/score`)
        .then(response => {return response.json()})
        .then(data => s.innerText=data);
    }
    const element = document.getElementById("team-name");

    if (element) {
        element.innerText = localStorage.getItem("battingTeam");
    }
};