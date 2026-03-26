const BOARD_SIZE = 15;
let board = [];
let currentPlayer = 1; // 1 for Black, 2 for White
let gameOver = false;

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    boardElement.innerHTML = '';
    board = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(0));
    currentPlayer = 1;
    gameOver = false;
    updateStatus();

    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = i;
            cell.dataset.col = j;

            if (i === 0) cell.classList.add('top-edge');
            if (i === BOARD_SIZE - 1) cell.classList.add('bottom-edge');
            if (j === 0) cell.classList.add('left-edge');
            if (j === BOARD_SIZE - 1) cell.classList.add('right-edge');

            const preview = document.createElement('div');
            preview.classList.add('preview', 'black');
            cell.appendChild(preview);

            cell.addEventListener('click', () => handleCellClick(i, j));
            
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(row, col) {
    if (gameOver || board[row][col] !== 0) return;

    board[row][col] = currentPlayer;
    const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
    cell.classList.add('occupied');
    
    cell.querySelector('.preview').remove();

    const piece = document.createElement('div');
    piece.classList.add('piece', currentPlayer === 1 ? 'black' : 'white');
    cell.appendChild(piece);

    if (checkWin(row, col, currentPlayer)) {
        gameOver = true;
        updateStatus(true);
        return;
    }

    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateStatus();
    updatePreviews();
}

function updatePreviews() {
    const previews = document.querySelectorAll('.preview');
    previews.forEach(p => {
        p.className = `preview ${currentPlayer === 1 ? 'black' : 'white'}`;
    });
}

function updateStatus(win = false) {
    if (win) {
        statusElement.innerHTML = `🎉 遊戲結束！<span class="player ${currentPlayer === 1 ? 'black-text' : 'white-text'}">${currentPlayer === 1 ? '● 黑子' : '○ 白子'}</span> 獲勝！`;
    } else {
        statusElement.innerHTML = `輪到：<span class="player ${currentPlayer === 1 ? 'black-text' : 'white-text'}">${currentPlayer === 1 ? '● 黑子' : '○ 白子'}</span>`;
    }
}

function checkWin(row, col, player) {
    const directions = [
        [0, 1],  // Horizontal
        [1, 0],  // Vertical
        [1, 1],  // Diagonal \
        [1, -1]  // Diagonal /
    ];

    for (let [dr, dc] of directions) {
        let count = 1;
        let winCells = [[row, col]];
        
        // Go positive direction
        let r = row + dr;
        let c = col + dc;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
            count++;
            winCells.push([r, c]);
            r += dr;
            c += dc;
        }
        
        // Go negative direction
        r = row - dr;
        c = col - dc;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
            count++;
            winCells.push([r, c]);
            r -= dr;
            c -= dc;
        }
        
        if (count >= 5) {
            highlightWin(winCells);
            return true;
        }
    }
    return false;
}

function highlightWin(cells) {
    for (const [r, c] of cells) {
        const cell = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
        const piece = cell.querySelector('.piece');
        if (piece) piece.classList.add('win-piece');
    }
}

restartBtn.addEventListener('click', initGame);

// Start game
initGame();
