const gameBoard = document.querySelector("#gameboard");
const infoDisplay = document.querySelector("#info");
const startCells = [
  "","","",
  "","","",
  "","",""
];

infoDisplay.textContent="Circle Goes First";
function createBoard(){
  startCells.forEach((_cell,index)=>{
    const cellElement=document.createElement("div")
    cellElement.classList.add("square")
    cellElement.id=index
    cellElement.addEventListener("click",addGo)
    const circleElement = document.createElement("div")

    
  })
};

createBoard();

function addGo(); {
  console.log("clicked")
}


