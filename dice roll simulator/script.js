const buttonEl = document.querySelector("#roll-button");
const diceEl = document.querySelector("#dice");
const rollHistoryEL = document.querySelector("#roll-history");

const historyList = [];

function rollDice(){
    const rollResult = Math.floor(Math.random() * 6) + 1;
    const diceFace = getDiceFace(rollResult);
    diceEl.innerHTML = diceFace
    historyList.push(rollResult);
    updateHistory();
}

function updateHistory(){
    rollHistoryEL.innerHTML = "";
    for(let i = 0; i < historyList.length; i++){
        const listItem = document.createElement("li");
        listItem.innerHTML = `Roll ${i + 1} 
        <span>${getDiceFace(historyList[i])}</span>
        `;
        rollHistoryEL.appendChild(listItem);
    }
}

function getDiceFace(rollResult){
    switch(rollResult){
        case 1:
            return "&#9856";
        case 2:
            return "&#9857";
        case 3:
            return "&#9858";
        case 4:
            return "&#9859";
        case 5:
            return "&#9860";
        case 6:
            return "&#9861";
        default:
            return "";
    }
}

buttonEl.addEventListener("click", () =>{
    diceEl.classList.add("roll-animation");
    setTimeout(() => {
        diceEl.classList.remove("roll-animation");
        rollDice()
    },700)
})