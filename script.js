
class piece {
    constructor(color, row, col) {
        this.color = color;
        this.row = row;
        this.col = col;
        this.isKing = false;
    }

    makeKing() {
        this.isKing = true; 
    }
}

class board {
    constructor() {
        this.currentplayer = 'white';
        this.selectedPiece = null;
        this.board = document.querySelector('.board');
        this.createBoard();
        this.pieces = [];
        this.initializePieces();
        this.addeventListeners();
        this.updateScore();
    }

    createBoard() {
        this.board.innerHTML = ''; // Clear existing squares
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                let square = document.createElement('div');
                square.classList.add('square');

                if ((row + col) % 2 === 0) {
                    square.classList.add('light');
                } else {
                    square.classList.add('dark');
                }

                // Add data attributes
                square.setAttribute('data-row', row);
                square.setAttribute('data-col', col);
                
                this.board.appendChild(square);
            }
        }
    }

    initializePieces() {
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 8; col++) {
                if ((row + col) % 2 !== 0) {
                    this.addPiece('black', row, col);
                }
            }
        }

        for (let row = 5; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                if ((row + col) % 2 !== 0) {
                    this.addPiece('white', row, col);
                }
            }
        }
    }

    addPiece(color, row, col) {
        let pieceElement = document.createElement('div');
        pieceElement.classList.add('piece', color);
        let square = this.board.querySelector(`.square[data-row='${row}'][data-col='${col}']`);
        square.appendChild(pieceElement);
        this.pieces.push(new piece(color, row, col));
    }

    addeventListeners() {
        let squares = this.board.querySelectorAll('.square');
        squares.forEach(square => {
            square.addEventListener('click', (event) => this.handleClick(event));
        });
    }

    handleClick(event) {
        let square = event.currentTarget;
        let row = parseInt(square.getAttribute('data-row'));
        let col = parseInt(square.getAttribute('data-col'));
        
        // If clicking on a piece
        if (square.firstChild && !square.classList.contains('valid-move')) {
            this.RemoveSelection();
            this.selectPiece(square, row, col);
        }
        // If clicking on a valid move square
        else if (square.classList.contains('valid-move')) {
            this.movePiece(square, row, col);
        }
    }

    selectPiece(square, row, col) {
        let piece = square.firstChild;
        if (!piece) return;
        
        if ((this.currentplayer === 'white' && piece.classList.contains('white')) ||
            (this.currentplayer === 'black' && piece.classList.contains('black'))) {
            square.classList.add('selected');
            this.selectedPiece = { row, col };
            let validMoves = this.getValidMoves(row, col);
            
            for (let move of validMoves) {
                let targetSquare = this.board.querySelector(`.square[data-row='${move.row}'][data-col='${move.col}']`);
                targetSquare.classList.add('valid-move');
            }
            // console.log(`Selected ${this.currentplayer} piece at (${row}, ${col})`);
        } else {
            // console.log(`It's ${this.currentplayer}'s turn.`);
        }
    }

    RemoveSelection() {
        let selectedSquares = this.board.querySelectorAll('.square.selected, .square.valid-move');
        selectedSquares.forEach(square => {
            square.classList.remove('selected');
            square.classList.remove('valid-move');
        });
    }

    getValidMoves(row, col) {
        let moves = [];
        let directions = [];
        
        // Get piece to check if it's a king
        let selectedSquare = this.board.querySelector(`.square[data-row='${row}'][data-col='${col}']`);
        let pieceElement = selectedSquare.firstChild;
        let isKing = pieceElement && pieceElement.classList.contains('king');
        
        // White pieces move up (-1), Black pieces move down (+1), Kings move both
        if (this.currentplayer === 'white') {
            directions.push([-1, -1], [-1, 1]);
            if (isKing) directions.push([1, -1], [1, 1]);
        } else {
            directions.push([1, -1], [1, 1]);
            if (isKing) directions.push([-1, -1], [-1, 1]);
        }
        
        directions.forEach(direction => {
            let newRow = row + direction[0];
            let newCol = col + direction[1];
            
            if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
                let targetSquare = this.board.querySelector(`.square[data-row='${newRow}'][data-col='${newCol}']`);
                
                if (!targetSquare.firstChild) {
                    moves.push({row: newRow, col: newCol});
                } else {
                    // Check for capture moves
                    let captureRow = row + direction[0] * 2;
                    let captureCol = col + direction[1] * 2;
                    
                    if (captureRow >= 0 && captureRow < 8 && captureCol >= 0 && captureCol < 8) {
                        let captureSquare = this.board.querySelector(`.square[data-row='${captureRow}'][data-col='${captureCol}']`);
                        if (!captureSquare.firstChild) {
                            let enemyPiece = targetSquare.firstChild;
                            if ((this.currentplayer === 'white' && enemyPiece.classList.contains('black')) ||
                                (this.currentplayer === 'black' && enemyPiece.classList.contains('white'))) {
                                moves.push({row: captureRow, col: captureCol, isCapture: true, captureRow: newRow, captureCol: newCol});
                            }
                        }
                    }
                }
            }
        });
        
        return moves;  
    }

    movePiece(targetSquare, row, col) {
        let selectedSquare = this.board.querySelector('.square.selected');
        let piece = selectedSquare.firstChild;
        let selectedRow = parseInt(selectedSquare.getAttribute('data-row'));
        let selectedCol = parseInt(selectedSquare.getAttribute('data-col'));
        
        // Check if this is a capture move
        let move = this.getValidMoves(selectedRow, selectedCol).find(m => m.row === row && m.col === col);
        
        targetSquare.appendChild(piece);
        
        // Handle capture
        if (move && move.isCapture) {
            let captureSquare = this.board.querySelector(`.square[data-row='${move.captureRow}'][data-col='${move.captureCol}']`);
            let capturedPiece = captureSquare.firstChild;
            capturedPiece.remove();
            // console.log(`Captured enemy piece!`);
        }
        
        // Check for king promotion
        if ((this.currentplayer === 'white' && row === 0) || 
            (this.currentplayer === 'black' && row === 7)) {
            piece.classList.add('king');
            // console.log(`Piece promoted to King!`);
        }
        
        this.RemoveSelection();
        this.currentplayer = this.currentplayer === 'white' ? 'black' : 'white';
        document.getElementById('gameInfo').innerText = `${this.currentplayer.charAt(0).toUpperCase() + this.currentplayer.slice(1)}'s Turn`;
        this.updateScore();
        
        // Check for winner
        this.checkWinner();
    }

    updateScore() {
        let blackCount = this.board.querySelectorAll('.piece.black').length;
        let whiteCount = this.board.querySelectorAll('.piece.white').length;
        
        document.getElementById('WhiteScore').innerText = whiteCount;
        document.getElementById('blackScore').innerText = blackCount;
    }

    checkWinner() {
        let blackCount = this.board.querySelectorAll('.piece.black').length;
        let whiteCount = this.board.querySelectorAll('.piece.white').length;
        
        if (blackCount === 0) {
            document.getElementById('gameInfo').innerText = "White Wins!";
        } else if (whiteCount === 0) {
            document.getElementById('gameInfo').innerText = "Black Wins!";
        }
    }

    resetGame() {
        this.currentplayer = 'white';
        this.selectedPiece = null;
        this.pieces = [];
        this.createBoard();
        this.initializePieces();
        this.addeventListeners();
        this.updateScore();
        document.getElementById('gameInfo').innerText = "White's Turn";
    }
}

class checker {
    constructor() {
        this.board = new board();
        // this.board.resetGame();
    }
}

const game = new checker();

// Add reset button functionality
document.addEventListener('DOMContentLoaded', function() {
    let resetBtn = document.querySelector('button[onclick="newGame()"]');
    if (resetBtn) {
        resetBtn.onclick = function() {
            game.board.resetGame();
        };
    }
});