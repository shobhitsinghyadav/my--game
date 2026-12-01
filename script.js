
const game = new Chess();

const board = document.getElementById("board");
const status = document.getElementById("status");

let selectedSquare = null;

const pieces = {
    wK: "♔", wQ: "♕",
    wR: "♖", wB: "♗",
    wN: "♘", wP: "♙",

    bK: "♚", bQ: "♛",
    bR: "♜", bB: "♝",
    bN: "♞", bP: "♟"
};

// Create chessboard
function createBoard() {
    board.innerHTML = "";

    const position = game.board();

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {

            const square = document.createElement("div");

            const squareName =
                "abcdefgh"[col] + (8 - row);

            square.classList.add("square");

            if ((row + col) % 2 === 0) {
                square.classList.add("white");
            } else {
                square.classList.add("black");
            }

            const piece = position[row][col];

            if (piece) {
                const key = piece.color + piece.type.toUpperCase();
                square.textContent = pieces[key];
            }

            square.dataset.square = squareName;

            square.addEventListener("click", () => {
                handleClick(squareName);
            });

            board.appendChild(square);
        }
    }

    updateStatus();
}

// Handle piece clicks
function handleClick(square) {

    if (game.game_over()) return;

    if (selectedSquare === null) {

        const piece = game.get(square);

        if (piece && piece.color === game.turn()) {
            selectedSquare = square;
            showLegalMoves(square);
        }

    } else {

        const move = game.move({
            from: selectedSquare,
            to: square,
            promotion: "q"
        });

        if (move) {
            selectedSquare = null;
            createBoard();
        } else {

            const piece = game.get(square);

            if (piece && piece.color === game.turn()) {
                selectedSquare = square;
                showLegalMoves(square);
            } else {
                selectedSquare = null;
                createBoard();
            }
        }
    }
}

// Show possible legal moves
function showLegalMoves(square) {

    createBoard();

    const squares = document.querySelectorAll(".square");

    squares.forEach(element => {

        const name = element.dataset.square;

        if (name === square) {
            element.classList.add("selected");
        }
    });

    const moves = game.moves({
        square: square,
        verbose: true
    });

    moves.forEach(move => {

        const target = document.querySelector(
            `[data-square="${move.to}"]`
        );

        if (target) {
            target.style.outline = "4px solid yellow";
        }
    });
}

// Update game status
function updateStatus() {

    if (game.in_checkmate()) {
        status.textContent =
            "Checkmate! " +
            (game.turn() === "w" ? "Black" : "White") +
            " Wins!";
    }

    else if (game.in_draw()) {
        status.textContent = "Game Draw!";
    }

    else if (game.in_check()) {
        status.textContent =
            (game.turn() === "w" ? "White" : "Black") +
            " is in Check!";
    }

    else {
        status.textContent =
            game.turn() === "w"
            ? "White's Turn"
            : "Black's Turn";
    }
}

// Undo last move
function undoMove() {
    game.undo();
    selectedSquare = null;
    createBoard();
}

// Restart game
function restartGame() {
    game.reset();
    selectedSquare = null;
    createBoard();
}

// Start game
createBoard();
