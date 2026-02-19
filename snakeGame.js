console.log('Hello!');
let size = 10;
function matrix(n) {
  let res = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push('');
    }
    res.push(row);
  }
  return res;
}

function matrixConversion(matrix) {
  let res = '';
  for (let i = 0; i < matrix.length; i++) {
    let row = '';
    for (let j = 0; j < matrix.length; j++) {
      row += '  ' + matrix[i][j];
    }
    res += row + '\n';
  }
  return res;
}

let data = matrix(size);
let x = 0;
let y = 0;
let ball = '*';
let snake = '$';
let snakeLength = 2;
let arrayStore = [];
let gameOver = false;
let count = 0;

function ballAtRandom() {
  let isVaccant = true;
  let ballX;
  let ballY;
  while (isVaccant) {
    ballX = Math.floor(Math.random() * size);
    ballY = Math.floor(Math.random() * size);
    if (data[ballY][ballX] === '') {
      isVaccant = false;
    }
  }
  data[ballY][ballX] = ball;
}
ballAtRandom();

function render() {
  console.log(matrixConversion(data));
}
data[x][y] = snake;

function snakeTouchesItsBody() {
  for (let i = 0; i < arrayStore.length; i++) {
    if (arrayStore[i].x === x && arrayStore[i].y === y) {
      return true;
    }
  }
  return false;
}

function handleMovement() {
  if (gameOver === true) return;
  if (snakeTouchesItsBody()) {
    gameOver = true;
    data[x][y] = '0';
    alert('game is over');
    render();
    return;
  }

  if (data[x][y] === ball) {
    console.log('snake eats ball');
    snakeLength++;
    count++;
    console.log('score is :', count);
    ballAtRandom();
  }

  arrayStore.push({ x: x, y: y });
  if (arrayStore.length > snakeLength) {
    let removeTail = arrayStore.shift();
    data[removeTail.x][removeTail.y] = '';
  }

  for (let i = 0; i < arrayStore.length; i++) {
    data[arrayStore[i].x][arrayStore[i].y] = snake;
  }
  data[x][y] = snake;

  render();
}

function moveLeft() {
  if (gameOver === true) return;
  data[x][y] = '';
  y--;
  if (y < 0) {
    y = size - 1;
  }
  handleMovement();
}
function moveRight() {
  if (gameOver === true) return;
  data[x][y] = '';
  y++;
  if (y >= size) {
    y = 0;
  }
  handleMovement();
}
function moveUpward() {
  if (gameOver === true) return;
  data[x][y] = '';
  x--;
  if (x < 0) {
    x = size - 1;
  }
  handleMovement();
}
function moveDownward() {
  if (gameOver === true) return;
  data[x][y] = '';
  x++;
  if (x >= size) {
    x = 0;
  }
  handleMovement();
}

function resetGame() {
  gameOver = false;
  x = 0;
  y = 0;
  snakeLength = 2;
  arrayStore = [];
  count = 0;
  console.log('score is ', count);
  data = matrix(size);
  data[x][y] = snake;
  ballAtRandom();
  render();
  handleMovement();
}

document.addEventListener('keydown', (e) => {
  console.log(e.code, 'is pressed');

  switch (e.code) {
    case 'ArrowLeft':
      moveLeft();
      break;

    case 'ArrowRight':
      moveRight();
      break;
    case 'ArrowUp':
      moveUpward();
      break;
    case 'ArrowDown':
      moveDownward();
      break;
    case 'Space':
      resetGame();
      break;
  }
});
render();
