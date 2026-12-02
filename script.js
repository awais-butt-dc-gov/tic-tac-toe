const cells = Array.from(document.querySelectorAll(".cell"));
const statusMessage = document.querySelector("#game-status");
const restartButton = document.querySelector("#restart");

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

function finishGame(message) {
  gameOver = true;
  statusMessage.textContent = message;
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function playTurn(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (gameOver || board[index]) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.setAttribute(
    "aria-label",
    `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}, ${currentPlayer}`,
  );
  cell.disabled = true;
  cell.classList.toggle("cell--o", currentPlayer === "O");

  const winningLine = winningLines.find((line) =>
    line.every((position) => board[position] === currentPlayer),
  );

  if (winningLine) {
    winningLine.forEach((position) => cells[position].classList.add("cell--winner"));
    finishGame(`${currentPlayer} wins!`);
    return;
  }

  if (board.every(Boolean)) {
    finishGame("It's a draw!");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusMessage.textContent = `${currentPlayer}'s turn`;
}

function restartGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  statusMessage.textContent = "X's turn";

  cells.forEach((cell, index) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("cell--o", "cell--winner");
    cell.setAttribute(
      "aria-label",
      `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}, empty`,
    );
  });
}

cells.forEach((cell) => cell.addEventListener("click", playTurn));
restartButton.addEventListener("click", restartGame);
