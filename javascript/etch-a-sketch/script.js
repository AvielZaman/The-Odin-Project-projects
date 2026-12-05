const CONTAINER_SIZE = 1000;

const container = document.querySelector(".container");
const changeBtn = document.querySelector("#change");
const blackPenBtn = document.querySelector("#black-pen");
const randomPenBtn = document.querySelector("#random-pen");

function createDivs(gridSize, cellSize) {
    // first clear the container
    container.innerHTML = "";
    // then fill it
    for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
            const div = document.createElement("div");
            div.classList.add("cell");
            div.style.width = `${cellSize}px`;
            div.style.height = `${cellSize}px`;
            div.addEventListener('mouseover', () => {
                if (penMode === "black") {
                    div.style.backgroundColor = "rgb(0,0,0)";
                } else {
                    div.style.backgroundColor = `rgb(
                        ${Math.floor(Math.random() * 256)},
                        ${Math.floor(Math.random() * 256)},
                        ${Math.floor(Math.random() * 256)})`;
                }
            });
            container.appendChild(div);
        }
    }
}

let gridSize = 16;   
let penMode = "black";

// Just for the start (16x16 grid with 62.5 cell size (1000/16) and black pen):
createDivs(16,62.5, "black");

function dynamicGrid(){
    do{
        gridSize = Number(prompt("Enter grid size between 16-100 : "));
    } while(gridSize < 16 || gridSize > 100);

    const cellSize= CONTAINER_SIZE/gridSize;
    createDivs(gridSize, cellSize, penMode);
}

// change grid when "change" button is clicked
changeBtn.addEventListener('click', () => {
    dynamicGrid();
});

randomPenBtn.addEventListener('click', () => penMode = "random");
blackPenBtn.addEventListener('click', () => penMode = "black");