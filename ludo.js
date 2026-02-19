let len = 15;

let starPositions = [
  [6, 0],

  [6, 2],
  [6, 3],
  [6, 4],
  [6, 5],

  [5, 6],
  [4, 6],
  [3, 6],

  [1, 6],
  [0, 6],

  [0, 7],
  [0, 8],

  [2, 8],
  [3, 8],
  [4, 8],
  [5, 8],

  [6, 9],
  [6, 10],
  [6, 11],

  [6, 13],
  [6, 14],

  [7, 14],
  [8, 14],

  [8, 12],
  [8, 11],
  [8, 10],
  [8, 9],

  [9, 8],
  [10, 8],
  [11, 8],

  [13, 8],
  [14, 8],

  [14, 7],
  [14, 6],

  [12, 6],
  [11, 6],
  [10, 6],
  [9, 6],

  [8, 5],
  [8, 4],
  [8, 3],

  [8, 1],
  [8, 0],
  [7, 0],
  [6, 0],
];

let path1 = [
  [6, 1],
  [6, 2],
  [6, 3],
  [6, 4],
  [6, 5],

  [5, 6],
  [4, 6],
  [3, 6],
  [2, 6],
  [1, 6],
  [0, 6],

  [0, 7],
  [0, 8],
  [1, 8],
  [2, 8],
  [3, 8],
  [4, 8],
  [5, 8],

  [6, 9],
  [6, 10],
  [6, 11],
  [6, 12],
  [6, 13],
  [6, 14],

  [7, 14],
  [8, 14],
  [8, 13],
  [8, 12],
  [8, 11],
  [8, 10],
  [8, 9],

  [9, 8],
  [10, 8],
  [11, 8],
  [12, 8],
  [13, 8],
  [14, 8],

  [14, 7],
  [14, 6],
  [13, 6],
  [12, 6],
  [11, 6],
  [10, 6],
  [9, 6],

  [8, 5],
  [8, 4],
  [8, 3],
  [8, 2],
  [8, 1],
  [8, 0],
  [7, 0],
  [7, 1],
  [7, 2],
  [7, 3],
  [7, 4],
  [7, 5],
];
let path2 = [
  [1, 8],
  [2, 8],
  [3, 8],
  [4, 8],
  [5, 8],

  [6, 9],
  [6, 10],
  [6, 11],
  [6, 12],
  [6, 13],
  [6, 14],

  [7, 14],
  [8, 14],
  [8, 13],
  [8, 12],
  [8, 11],
  [8, 10],
  [8, 9],

  [9, 8],
  [10, 8],
  [11, 8],
  [12, 8],
  [13, 8],
  [14, 8],
  [14, 7],
  [14, 6],
  [13, 6],
  [12, 6],
  [11, 6],
  [10, 6],
  [9, 6],

  [8, 5],
  [8, 4],
  [8, 3],
  [8, 2],
  [8, 1],
  [8, 0],
  [7, 0],
  [6, 0],
  [6, 1],
  [6, 2],
  [6, 3],
  [6, 4],
  [6, 5],

  [5, 6],
  [4, 6],
  [3, 6],
  [2, 6],
  [1, 6],
  [0, 6],

  [0, 7],
  [1, 7],
  [2, 7],
  [3, 7],
  [4, 7],
  [5, 7],
];

let path3 = [
  [8, 13],
  [8, 12],
  [8, 11],
  [8, 10],
  [8, 9],

  [9, 8],
  [10, 8],
  [11, 8],
  [12, 8],
  [13, 8],
  [14, 8],
  [14, 7],
  [14, 6],
  [13, 6],
  [12, 6],
  [11, 6],
  [10, 6],
  [9, 6],

  [8, 5],
  [8, 4],
  [8, 3],
  [8, 2],
  [8, 1],
  [8, 0],
  [7, 0],
  [6, 0],
  [6, 1],
  [6, 2],
  [6, 3],
  [6, 4],
  [6, 5],

  [5, 6],
  [4, 6],
  [3, 6],
  [2, 6],
  [1, 6],
  [0, 6],

  [0, 7],
  [0, 8],
  [1, 8],
  [2, 8],
  [3, 8],
  [4, 8],
  [5, 8],

  [6, 9],
  [6, 10],
  [6, 11],
  [6, 12],
  [6, 13],
  [6, 14],

  [7, 14],
  [7, 13],
  [7, 12],
  [7, 11],
  [7, 10],
  [7, 9],
];

const path4 = [
  [13, 6],
  [12, 6],
  [11, 6],
  [10, 6],
  [9, 6],
  [8, 5],
  [8, 4],
  [8, 3],
  [8, 2],
  [8, 1],
  [8, 0],
  [7, 0],
  [6, 0],
  [6, 1],
  [6, 2],
  [6, 3],
  [6, 4],
  [6, 5],

  [5, 6],
  [4, 6],
  [3, 6],
  [2, 6],
  [1, 6],
  [0, 6],

  [0, 7],
  [0, 8],
  [1, 8],
  [2, 8],
  [3, 8],
  [4, 8],
  [5, 8],

  [6, 9],
  [6, 10],
  [6, 11],
  [6, 12],
  [6, 13],
  [6, 14],

  [7, 14],
  [8, 14],
  [8, 13],
  [8, 12],
  [8, 11],
  [8, 10],
  [8, 9],

  [9, 8],
  [10, 8],
  [11, 8],
  [12, 8],
  [13, 8],
  [14, 8],

  [14, 7],
  [13, 7],
  [12, 7],
  [11, 7],
  [10, 7],
  [9, 7],
];

let grid1 = [
  [1, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 1],
  [2, 2],
  [2, 3],
  [2, 4],
  [3, 1],
  [3, 2],
  [3, 3],
  [3, 4],
  [4, 1],
  [4, 2],
  [4, 3],
  [4, 4],
];

let grid2 = [
  [1, 10],
  [1, 11],
  [1, 12],
  [1, 13],
  [2, 10],
  [2, 11],
  [2, 12],
  [2, 13],
  [3, 10],
  [3, 11],
  [3, 12],
  [3, 13],
  [4, 10],
  [4, 11],
  [4, 12],
  [4, 13],
];
let grid3 = [
  [10, 1],
  [10, 2],
  [10, 3],
  [10, 4],
  [11, 1],
  [11, 2],
  [11, 3],
  [11, 4],
  [12, 1],
  [12, 2],
  [12, 3],
  [12, 4],
  [13, 1],
  [13, 2],
  [13, 3],
  [13, 4],
];
let grid4 = [
  [10, 10],
  [10, 11],
  [10, 12],
  [10, 13],
  [11, 10],
  [11, 11],
  [11, 12],
  [11, 13],
  [12, 10],
  [12, 11],
  [12, 12],
  [12, 13],
  [13, 10],
  [13, 11],
  [13, 12],
  [13, 13],
];
let starShape = [
  [2, 6],
  [6, 12],
  [12, 8],
  [8, 2],
];
let greenStar = [2, 6];
let blueStar = [6, 12];
let yellowStar = [12, 8];
let redStar = [8, 2];

let dice1 = [[7, 7]]; //1 on dice
let dice2 = [
  [6, 7],
  [8, 7],
]; //2 on dice
let dice3 = [
  [7, 7],
  [6, 7],
  [8, 7],
]; //3 on dice
let dice4 = [
  [6, 6],
  [6, 8],
  [8, 6],
  [8, 8],
]; //4 on dice
let dice5 = [
  [6, 6],
  [6, 8],
  [8, 6],
  [8, 8],
  [7, 7],
]; //5 on dice
let dice6 = [
  [6, 6],
  [6, 8],
  [8, 6],
  [8, 8],
  [7, 6],
  [7, 8],
]; //6 on dice
function positionCheck(i, j, positons) {
  for (let pos of positons) {
    if (pos[0] === i && pos[1] === j) {
      return true;
    }
  }
  return false;
}
let oneGreen = [
  [0, 0],
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],

  [1, 0],
  [2, 0],
  [3, 0],
  [4, 0],

  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],

  [5, 0],
  [5, 1],
  [5, 2],
  [5, 3],
  [5, 4],
  [5, 5],
  [6, 1],
];
let twoBlue = [
  [0, 9],
  [0, 10],
  [0, 11],
  [0, 12],
  [0, 13],
  [0, 14],

  [1, 9],
  [2, 9],
  [3, 9],
  [4, 9],
  [1, 14],
  [2, 14],
  [3, 14],
  [4, 14],

  [5, 9],
  [5, 10],
  [5, 11],
  [5, 12],
  [5, 13],
  [5, 14],
  [1, 8],
];
let threeyellow = [
  [9, 9],
  [9, 10],
  [9, 11],
  [9, 12],
  [9, 13],
  [9, 14],

  [10, 9],
  [11, 9],
  [12, 9],
  [13, 9],

  [10, 14],
  [11, 14],
  [12, 14],
  [13, 14],

  [14, 9],
  [14, 10],
  [14, 11],
  [14, 12],
  [14, 13],
  [14, 14],
  [8, 13],
];
let fourRed = [
  [9, 0],
  [9, 1],
  [9, 2],
  [9, 3],
  [9, 4],
  [9, 5],
  [10, 0],
  [11, 0],
  [12, 0],
  [13, 0],
  [10, 5],
  [11, 5],
  [12, 5],
  [13, 5],
  [14, 0],
  [14, 1],
  [14, 2],
  [14, 3],
  [14, 4],
  [14, 5],
  [13, 6],
];
let g1 = [
  [7, 1],
  [7, 2],
  [7, 3],
  [7, 4],
  [7, 5],
];
let b1 = [
  [1, 7],
  [2, 7],
  [3, 7],
  [4, 7],
  [5, 7],
];
let y1 = [
  [7, 9],
  [7, 10],
  [7, 11],
  [7, 12],
  [7, 13],
];
let r1 = [
  [9, 7],
  [10, 7],
  [11, 7],
  [12, 7],
  [13, 7],
];

let allGreen = [
  [1, 2],
  [2, 3],
  [3, 2],
  [4, 3],
];
let allBlue = [
  [1, 11],
  [2, 12],
  [3, 11],
  [4, 12],
];

let allYellow = [
  [10, 11],
  [11, 12],
  [12, 11],
  [13, 12],
];
let allRed = [
  [10, 2],
  [11, 3],
  [12, 2],
  [13, 3],
];
let diceValue = 0;

function matrix(n) {
  let res = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      if (positionCheck(i, j, starShape)) {
        if (i === greenStar[0] && j === greenStar[1]) {
          row.push('💚');
        } else if (i === blueStar[0] && j === blueStar[1]) {
          row.push('💙');
        } else if (i === yellowStar[0] && j === yellowStar[1]) {
          row.push('💛');
        } else if (i === redStar[0] && j === redStar[1]) {
          row.push('❤️');
        }
      } else if (positionCheck(i, j, starPositions)) {
        row.push('*');
      } else if (positionCheck(i, j, grid1)) {
        if (positionCheck(i, j, allGreen)) {
          row.push('😀');
        } else {
          row.push('#');
        }
      } else if (positionCheck(i, j, grid2)) {
        if (positionCheck(i, j, allBlue)) {
          row.push('😁');
        } else {
          row.push('#');
        }
      } else if (positionCheck(i, j, grid3)) {
        if (positionCheck(i, j, allRed)) {
          row.push('😎');
        } else {
          row.push('#');
        }
      } else if (positionCheck(i, j, grid4)) {
        if (positionCheck(i, j, allYellow)) {
          row.push('🤣');
        } else {
          row.push('#');
        }
      } else if (positionCheck(i, j, g1)) {
        row.push('👽');
      } else if (positionCheck(i, j, b1)) {
        row.push('⚽');
      } else if (positionCheck(i, j, y1)) {
        row.push('👌');
      } else if (positionCheck(i, j, r1)) {
        row.push('🔴');
      } else if (positionCheck(i, j, oneGreen)) {
        row.push('%');
      } else if (positionCheck(i, j, twoBlue)) {
        row.push('~');
      } else if (positionCheck(i, j, twoBlue)) {
        row.push('~');
      } else if (positionCheck(i, j, threeyellow)) {
        row.push('@');
      } else if (positionCheck(i, j, fourRed)) {
        row.push('`');
      } else if (diceValue === 1 && positionCheck(i, j, dice1)) {
        row.push('^');
      } else if (diceValue === 2 && positionCheck(i, j, dice2)) {
        row.push('^');
      } else if (diceValue === 3 && positionCheck(i, j, dice3)) {
        row.push('^');
      } else if (diceValue === 4 && positionCheck(i, j, dice4)) {
        row.push('^');
      } else if (diceValue === 5 && positionCheck(i, j, dice5)) {
        row.push('^');
      } else if (diceValue === 6 && positionCheck(i, j, dice6)) {
        row.push('^');
      } else {
        row.push('!');
      }
    }
    res.push(row);
  }
  return res;
}
console.log(matrix(len));

function matrixConverter(matrix) {
  let res = '';
  for (let i = 0; i < matrix.length; i++) {
    let row = '';
    for (let j = 0; j < matrix.length; j++) {
      if (matrix[i][j] === '*') {
        row += '  ' + '*';
      } else if (matrix[i][j] === '!') {
        row += ' ' + '!';
      } else if (matrix[i][j] === '#') {
        row += ' ' + '#';
      } else if (matrix[i][j] === '💚') {
        row += ' ' + '💚';
      } else if (matrix[i][j] === '^') {
        row += ' ' + '^';
      } 
      else {
        row += '  ' + '.';
      }
    }
    res += row + '\n';
  }
  return res;
}
console.log(matrixConverter(matrix(len)));

let greenOutStatus = [false, false, false, false];
let blueOutStatus = [false, false, false, false];
let yellowOutStatus = [false, false, false, false];
let redOutStatus = [false, false, false, false];
let currentPositionIndex1 = [0, 0, 0, 0];
let currentPositionIndex2 = [0, 0, 0, 0];
let currentPositionIndex3 = [0, 0, 0, 0];
let currentPositionIndex4 = [0, 0, 0, 0];
let data = matrix(len);
console.log(data);
function displaying() {
  data = matrix(len);
  for (let i = 0; i < 4; i++) {
    if (greenOutStatus[i] === true) {
      let pos = path1[currentPositionIndex1[i]];
      if (pos) data[pos[0]][pos[1]] = '😀';
    }

    if (greenOutStatus[i] === true) {
      let greenGoti = allGreen[i];
      data[greenGoti[0]][greenGoti[1]] = '#';
    }

    if (blueOutStatus[i] === true) {
      let pos = path2[currentPositionIndex2[i]];
      if (pos) data[pos[0]][pos[1]] = '😁';
    }
    if (blueOutStatus[i] === true) {
      let blueGoti = allBlue[i];
      data[blueGoti[0]][blueGoti[1]] = '#';
    }

    if (yellowOutStatus[i] === true) {
      let pos = path3[currentPositionIndex3[i]];
      if (pos) data[pos[0]][pos[1]] = '🤣';
    }
    if (yellowOutStatus[i] === true) {
      let yellowGoti = allYellow[i];
      data[yellowGoti[0]][yellowGoti[1]] = '#';
    }

    if (redOutStatus[i] === true) {
      let pos = path4[currentPositionIndex4[i]];
      if (pos) data[pos[0]][pos[1]] = '😎';
    }
    if (redOutStatus[i] === true || redOutStatus[i] === 'PASS') {
      let redGoti = allRed[i];
      data[redGoti[0]][redGoti[1]] = '#';
    }
  }
}
displaying();
function randomNumberOnDice() {
  let num = Math.floor(Math.random() * 6) + 1;
  return num;
}
let diceRoll = randomNumberOnDice();
let isMoving = false;
let countGreen = 0;
let countBlue = 0;
let countYellow = 0;
let countRed = 0;
let winningState = false;
function moveOnPath1(steps, index) {
  if (steps <= 0) {
    isMoving = false;
    return;
  }
  isMoving = true;
  currentPositionIndex1[index]++;
  if (currentPositionIndex1[index] >= path1.length - 1) {
    greenOutStatus[index] = 'Win';

    countGreen--;
    isMoving = false;
    // alert(`Green goti win and  ${countGreen} green goti bacha hai`);
    winningState = true;
    setTimeout(() => {
      winningState = false;
    }, 2000);
    displaying();
    return;
  }
  displaying();
  setTimeout(() => moveOnPath1(steps - 1, index), 300);
}

function moveOnPath2(steps, index) {
  if (steps <= 0) {
    isMoving = false;
    return;
  }
  isMoving = true;
  currentPositionIndex2[index]++;
  if (currentPositionIndex2[index] >= path2.length - 1) {
    blueOutStatus[index] = 'Win';

    countBlue--;
    isMoving = false;
    // alert(`Blue goti win hui and  ${countBlue} blue goti bachi hai`);
    winningState = true;
    setTimeout(() => {
      winningState = false;
    }, 2000);
    displaying();
    return;
  }
  displaying();
  setTimeout(() => moveOnPath2(steps - 1, index), 300);
}

function moveOnPath3(steps, index) {
  if (steps <= 0) {
    isMoving = false;
    return;
  }
  isMoving = true;
  currentPositionIndex3[index]++;
  if (currentPositionIndex3[index] >= path3.length - 1) {
    yellowOutStatus[index] = 'Win';

    countYellow--;
    isMoving = false;
    // alert(`Yellow goti win hui and ${countYellow} yellow goti bachi hai`);
    winningState = true;
    setTimeout(() => {
      winningState = false;
    }, 2000);
    displaying();
    return;
  }
  displaying();
  setTimeout(() => moveOnPath3(steps - 1, index), 300);
}

function moveOnPath4(steps, index) {
  if (steps <= 0) {
    isMoving = false;
    return;
  }
  isMoving = true;
  currentPositionIndex4[index]++;
  if (currentPositionIndex4[index] >= path4.length - 1) {
    redOutStatus[index] = 'false';

    countRed--;
    isMoving = false;
    // alert(`Red goti win hui and  ${countRed} red goti bachi hai`);
    winningState = true;
    setTimeout(() => {
      winningState = false;
    }, 2000);
    displaying();
    return;
  }
  displaying();
  setTimeout(() => moveOnPath4(steps - 1, index), 300);
}
function resetGame() {
  currentPositionIndex1 = [0, 0, 0, 0];
  currentPositionIndex2 = [0, 0, 0, 0];
  currentPositionIndex3 = [0, 0, 0, 0];
  currentPositionIndex4 = [0, 0, 0, 0];
  greenOutStatus = [false, false, false, false];
  blueOutStatus = [false, false, false, false];
  yellowOutStatus = [false, false, false, false];
  redOutStatus = [false, false, false, false];
  diceValue = 0;
  countGreen = 0;
  countBlue = 0;
  countYellow = 0;
  countRed = 0;
  currentPlayer = 'green';
  displaying();
}

let currentPlayer = 'green';
let diceColor;
function changeTurn(diceRoll) {
  diceValue = diceRoll;
  switch (currentPlayer) {
    case 'green':
      let index1 = greenOutStatus.indexOf(false);

      diceColor = 'green';
      if (diceRoll === 6 && index1 !== -1) {
        greenOutStatus[index1] = true;
        currentPositionIndex1[index1] = 0;
        countGreen++;
        console.log(`count of green goti is ${countGreen} is out`);
      } else {
        for (let i = 0; i < 4; i++) {
          if (greenOutStatus[i] === true) {
            let stepsLeft1 = path1.length - 1 - currentPositionIndex1[i];
            if (diceRoll <= stepsLeft1) {
              console.log(`dice roll value of green player is 🟩 :`, diceRoll);
              moveOnPath1(diceRoll, i);
              break;
            }
          }
        }
      }
      if (diceRoll !== 6) {
        currentPlayer = 'blue';
      }

      break;
    case 'blue':
      let index2 = blueOutStatus.indexOf(false);

      diceColor = 'blue';
      if (diceRoll === 6 && index2 !== -1) {
        blueOutStatus[index2] = true;
        currentPositionIndex2[index2] = 0;
        countBlue++;
        console.log(`count of blue goti is ${countBlue} is out`);
      } else {
        for (let i = 0; i < 4; i++) {
          if (blueOutStatus[i] === true) {
            let stepsLeft2 = path2.length - 1 - currentPositionIndex2[i];
            if (diceRoll <= stepsLeft2) {
              console.log(`dice roll value of blue player is 🟦 :`, diceRoll);
              moveOnPath2(diceRoll, i);
              break;
            }
          }
        }
      }
      if (diceRoll !== 6) {
        currentPlayer = 'yellow';
      }
      break;

    case 'yellow':
      let index3 = yellowOutStatus.indexOf(false);

      diceColor = 'yellow';
      if (diceRoll === 6 && index3 !== -1) {
        yellowOutStatus[index3] = true;
        currentPositionIndex3[index3] = 0;
        countYellow++;
        console.log(`count of yellow goti is ${countYellow} is out`);
      } else {
        for (let i = 0; i < 4; i++) {
          if (yellowOutStatus[i] === true) {
            let stepsLeft3 = path3.length - 1 - currentPositionIndex3[i];

            if (diceRoll <= stepsLeft3) {
              console.log(`dice roll value of yellow player is 🟨 :`, diceRoll);
              moveOnPath3(diceRoll, i);
              break;
            }
          }
        }
      }
      if (diceRoll !== 6) {
        currentPlayer = 'red';
      }
      break;
    case 'red':
      let index4 = redOutStatus.indexOf(false);

      diceColor = 'red';
      if (diceRoll === 6 && index4 !== -1) {
        redOutStatus[index4] = true;
        currentPositionIndex4[index4] = 0;
        countRed++;
        console.log(`count of red goti is ${countRed} is out`);
      } else {
        for (let i = 0; i < 4; i++) {
          if (redOutStatus[i] === true) {
            let stepsLeft4 = path4.length - 1 - currentPositionIndex4[i];

            if (diceRoll <= stepsLeft4) {
              console.log(`dice roll value of red player is 🟥:`, diceRoll);
              moveOnPath4(diceRoll, i);
              break;
            }
          }
        }
      }
      if (diceRoll !== 6) {
        currentPlayer = 'green';
      }

      break;
  }
  displaying();
}
document.addEventListener('keydown', (e) => {
  console.log(e.code, 'is pressed');
  switch (e.code) {
    case 'Space':
      if (isMoving === true) {
        return;
      }
      let diceRoll = randomNumberOnDice();
      console.log('value of diceRoll is:', diceRoll);
      diceValue = diceRoll;
      changeTurn(diceRoll);

      break;
    case 'Enter':
      diceValue = 0;
      resetGame();
      break;
  }
});
setInterval(() => {
  if (isMoving === false) {
    let diceRoll = randomNumberOnDice();
    console.log('value of diceRoll is:', diceRoll);
    diceValue = diceRoll;
    changeTurn(diceRoll);
  }
}, 100);

displaying();
