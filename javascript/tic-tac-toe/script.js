const gameBoard = (() => {
    const ROWS = 3;
    const COLS = 3;
    const board = [];

    for (let i = 0; i < ROWS; i++) {
        board[i] = [];
        for (let j = 0; j < COLS; j++) {
            board[i].push(Cell());
        }
    }

    const getBoard = () => board;

    // 'player' here is already the token string, so use it directly
    const playTurn = (row, column, token) => {
        board[row][column].addToken(token);
    };

    const printBoard = () => {
        board.map((row) => row.map((cell) => cell.getValue()));
    };

    const resetBoard = () => {
        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                board[i][j].addToken("");
            }
        }
    };

    return { getBoard, playTurn, printBoard, resetBoard, ROWS, COLS };
})();

function Cell() {
    let value = '';

    const addToken = (token) => {
        value = token;
    };

    const getValue = () => value;

    return { addToken, getValue };
}

const gameController = ((player1 = "Player1", player2 = "Player2") => {
    const players = [
        { name: player1, token: "X" },
        { name: player2, token: "O" }
    ];

    const getPlayers = () => players;

    let activePlayer = players[0];
    const getActivePlayer = () => activePlayer;

    const switchActivePlayer = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const checkWin = () => {
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
            [0, 4, 8], [2, 4, 6]              // diagonals
        ];

        const board = gameBoard.getBoard();

        for (let condition of winConditions) {
            const [a, b, c] = condition;
            const valA = board[Math.floor(a / 3)][a % 3].getValue();
            const valB = board[Math.floor(b / 3)][b % 3].getValue();
            const valC = board[Math.floor(c / 3)][c % 3].getValue();
            if (valA && valA === valB && valA === valC) return "win";
        }

        // Check for draw: all cells filled and no winner
        const allFilled = board.every(row => row.every(cell => cell.getValue() !== ''));
        if (allFilled) return "draw";

        return null; // game still going
    };

    const playRound = (row, column) => {
        gameBoard.playTurn(row, column, getActivePlayer().token);

        const gameState = checkWin();
        if (gameState === 'draw' || gameState === 'win') {
            return;
        }
        // only switch player after placing a token, not at init time
        switchActivePlayer();
    };

    const resetGame = () => {
        gameBoard.resetBoard();
        activePlayer = players[0];
    };

    return { getPlayers, getActivePlayer, switchActivePlayer, playRound, checkWin, resetGame };
})();


const displayController = (() => {
    const boardEl = document.querySelector(".board");

    for (let i = 0; i < gameBoard.ROWS; i++) {
        for (let j = 0; j < gameBoard.COLS; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.setAttribute("data-col", j);
            cell.setAttribute("data-row", i);
            cell.addEventListener("click", clickHandler);
            boardEl.appendChild(cell);
        }
    }

    function clickHandler(e) {
        const clickedCellRow = parseInt(e.target.dataset.row);
        const clickedCellCol = parseInt(e.target.dataset.col);

        const gameState = gameController.checkWin();
        const cellAlreadyTaken = gameBoard.getBoard()[clickedCellRow][clickedCellCol].getValue() !== '';

        if (gameState !== null || cellAlreadyTaken) return;

        gameController.playRound(clickedCellRow, clickedCellCol);
        updateScreen();
    }

    const updateScreen = () => {
        const board = gameBoard.getBoard();
        const gameState = gameController.checkWin();

        const gameCells = document.querySelectorAll(".cell");
        for (let i = 0; i < gameBoard.ROWS * gameBoard.COLS; i++) {
            gameCells[i].textContent = board[Math.floor(i / 3)][i % 3].getValue();
        }

        if (gameState === 'draw') {
            alert("It's a draw!");
        } else if (gameState === 'win') {
            alert(`${gameController.getActivePlayer().name} wins!`);
        }
    };

    const resetBtn = document.querySelector("#start-restart-btn");
    resetBtn.addEventListener("click", () => {
        gameController.resetGame();
        updateScreen();
    });

    updateScreen();
})();