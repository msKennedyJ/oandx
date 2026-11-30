const gameBoard = document.querySelector("#gameboard");
const infoDisplay = document.querySelector("#info");
const startCells = [
  "","","",
  "","","",
  "","",""
];

infoDisplay.textContent="Circle Goes First";
function createBoard(){
  startCells.forEach((cell,index)=>{
    const cellElement=document.createElement("div")
    cellElement.classList.add("square")
    cellElement.id=index
    const circleElement = document.createElement("div")

    
  })
};

createBoard();



