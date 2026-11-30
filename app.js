const gameBoard = document.querySelector("#gameboard");
const infoDisplay = document.querySelector("#info");
const startCells = [
  "","","",
  "","","",
  "","",""
];

infoDisplay.textContent="Circle Goes First";
function createBoard(){
  startCelles.forEach((cell,index)=>{
    const cellElement=document.createElement("div")
    gameBoard.appened(cellElement)
  })
};

createBoard();



