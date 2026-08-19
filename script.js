const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell) => {
    cell.addEventListener("click", handleCellClick);
});

function handleCellClick() {
    if (this.textContent !== "" || !gameActive) {
        return;
    }

    this.textContent = currentPlayer;

    checkWinner();
}

function checkWinner() {
    let winner = null;

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[b].textContent === cells[c].textContent
        ) {
            winner = cells[a].textContent;
            break;
        }
    }

    if (winner) {
        statusText.textContent = `Player ${winner} wins!`;
        gameActive = false;
        return;
    }

    const isDraw = [...cells].every(cell => cell.textContent !== "");

    if (isDraw) {
        statusText.textContent = "It's a draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

restartButton.addEventListener("click", restartGame);

function restartGame() {
    cells.forEach(cell => {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X's turn";
}
