const ROWS = 16;
const COLS = 16;
const CONTAINER_SIZE = 900;
const cellSize= CONTAINER_SIZE/ROWS;

const container = document.querySelector(".container");

function createDivs(){
    for(let row = 0; row < ROWS; row++){
        for(let col = 0; col < COLS; col++){
            const div = document.createElement("div");
            div.classList.add("cell");
            div.style.width = `${cellSize}px`;
            div.style.height = `${cellSize}px`;
            div.addEventListener('mouseover', () => {
                div.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)},
                                                 ${Math.floor(Math.random() * 256)},
                                                 ${Math.floor(Math.random() * 256)})`;
            });
            container.appendChild(div);
        }
    }
}

createDivs();

