const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const msg = document.querySelector('.msg');
const resetBtn = document.getElementById('reset');

canvas.width = 300;
canvas.height = 300;

let board = ['', '', '', '', '', '', '', '', ''];
let player = 'X';

function start() {
  ctx.clearRect(0, 0, 300, 300);
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'black';
  ctx.beginPath();

  ctx.moveTo(100, 0);
  ctx.lineTo(100, 300);
  ctx.moveTo(200, 0);
  ctx.lineTo(200, 300);

  ctx.moveTo(0, 100);
  ctx.lineTo(300, 100);
  ctx.moveTo(0, 200);
  ctx.lineTo(300, 200);
  ctx.stroke();
}

canvas.onclick = function (e) {
  let x = e.offsetX;
  let y = e.offsetY;
  let index;

  if (y < 100) {
    if (x < 100) index = 0;
    else if (x < 200) index = 1;
    else index = 2;
  } else if (y < 200) {
    if (x < 100) index = 3;
    else if (x < 200) index = 4;
    else index = 5;
  } else {
    if (x < 100) index = 6;
    else if (x < 200) index = 7;
    else index = 8;
  }

  if (board[index] === '') {
    board[index] = player;

    let drawX, drawY;

    if (index === 0 || index === 3 || index === 6) drawX = 30;
    else if (index === 1 || index === 4 || index === 7) drawX = 130;
    else drawX = 230;

    if (index < 3) drawY = 70;
    else if (index < 6) drawY = 170;
    else drawY = 270;

    ctx.font = '60px Arial';
    ctx.fillText(player, drawX, drawY);

    checkWinner();
    player = player === 'X' ? 'O' : 'X';
  }
};

function checkWinner() {
  const winLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let line of winLines) {
    let [a, b, c] = line;
    if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
      msg.innerHTML = 'Winner is: ' + board[a];

      return;
    }
  }
}

resetBtn.onclick = function () {
  start();
};

start();
