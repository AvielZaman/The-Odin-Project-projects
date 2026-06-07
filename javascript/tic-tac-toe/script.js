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

    const playTurn = (row, column, player) => {
        board[row][column].addToken(player.token);
    }

    const printBoard = () => {
        board.map((row) => row.map((cell) => cell.getValue()));
    }

    const resetBoard = () => {
        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                board[i][j].addToken("");
            }
        }
    }

    return { getBoard, playTurn, printBoard, resetBoard };
})();

function Cell() {
    let value = '';

    const addToken = (token) => {
        value = token;
    }

    const getValue = () => value;

    return { addToken, getValue };
}

function GameController(player1 = "Player1", player2 = "Player2") {
    const players = [
        {
            name: player1,
            token: "X"
        },

        {
            name: player2,
            token: "O"
        }
    ];

    const getPlayers = () => players;

    let activeplayer = players[0];
    const getActivePlayer = () => activeplayer;

    const switchActivePlayer = () => {
        activeplayer = activeplayer === players[0] ? players[1] : players[0];
    }

    const printRound = () => {
        gameBoard.printBoard();
    };

    const playRound = (row, column) => {
        gameBoard.playTurn(row, column, getActivePlayer().token);

        const gameState = checkWin();
        if (gameState === 'draw') {
            alert("draw");
            return;
        }
        else if (gameState === 'win') {
            alert(`${getActivePlayer()} won`);
            return;
        }
    };

    switchActivePlayer();
    printRound();

    const checkWin = () => {
        const winConditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        for (let condition in winConditions) {
            const [a, b, c] = condition;
            if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c])
                return "win";
        }

        return "draw";
    }

    const resetGame = () => {
        gameBoard.resetBoard();
        activeplayer = players[0];
    }

    printRound();

    return { getPlayers, getActivePlayer, switchActivePlayer, printRound, playRound, checkWin, resetGame }

}