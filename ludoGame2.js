let len = 15;
let originalSize = 15;
const value = len / originalSize;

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
  [6, 1],
  [1, 8],
  [8, 13],
  [13, 6],
];
console.log(starPositions.length);

let path1 = [
  [6, 1],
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
let path4 = [
  [13, 6],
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

let dicePatterns = {
  1: [[7, 7]],
  2: [
    [6, 7],
    [8, 7],
  ],
  3: [
    [7, 7],
    [6, 7],
    [8, 7],
  ],
  4: [
    [6, 6],
    [6, 8],
    [8, 6],
    [8, 8],
  ],
  5: [
    [6, 6],
    [6, 8],
    [8, 6],
    [8, 8],
    [7, 7],
  ],
  6: [
    [6, 6],
    [6, 8],
    [8, 6],
    [8, 8],
    [7, 6],
    [7, 8],
  ],
};
function positionCheck(i, j, positons) {
  for (let pos of positons) {
    if (pos[0] === i && pos[1] === j) {
      return true;
    }
  }
  return false;
}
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
  [1, 1],
  [1, 4],
  [4, 1],
  [4, 4],
];
let allBlue = [
  [1, 10],
  [1, 13],
  [4, 10],
  [4, 13],
];

let allYellow = [
  [10, 10],
  [10, 13],
  [13, 10],
  [13, 13],
];
let allRed = [
  [10, 1],
  [10, 4],
  [13, 1],
  [13, 4],
];

let diceValue = 0;

function matrix(n) {
  let res = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      let newI = Math.floor(i / value);
      let newJ = Math.floor(j / value);

      if (positionCheck(newI, newJ, starShape)) {
        if (newI === 2 && newJ === 6) row.push('💚');
        else if (newI === 6 && newJ === 12) row.push('💙');
        else if (newI === 12 && newJ === 8) row.push('💛');
        else if (newI === 8 && newJ === 2) row.push('❤️');
      } else if (positionCheck(newI, newJ, starPositions)) {
        row.push('*');
      } else if (positionCheck(newI, newJ, grid1)) {
        row.push('#');
      } else if (positionCheck(newI, newJ, grid2)) {
        row.push('#');
      } else if (positionCheck(newI, newJ, grid3)) {
        row.push('#');
      } else if (positionCheck(newI, newJ, grid4)) {
        row.push('#');
      } else if (positionCheck(newI, newJ, g1)) row.push('👽');
      else if (positionCheck(newI, newJ, b1)) row.push('⚽');
      else if (positionCheck(newI, newJ, y1)) row.push('👌');
      else if (positionCheck(newI, newJ, r1)) row.push('🔴');
      else if (positionCheck(newI, newJ, oneGreen)) row.push('%');
      else if (positionCheck(newI, newJ, twoBlue)) row.push('~');
      else if (positionCheck(newI, newJ, threeyellow)) row.push('@');
      else if (positionCheck(newI, newJ, fourRed)) row.push('`');
      else {
        let dicePos = dicePatterns[diceValue];
        if (dicePos && positionCheck(newI, newJ, dicePos)) {
          row.push('^');
        } else {
          row.push('!');
        }
      }
    }
    res.push(row);
  }
  return res;
}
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
      } else if (matrix[i][j] === '!') {
        row += ' ' + '!';
      } else if (matrix[i][j] === '^') {
        row += ' ' + '^';
      } else {
        row += '  ' + '.';
      }
    }
    res += row + '\n';
  }
  return res;
}

// console.log(matrixConverter(matrix(len)));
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
function displaying(n) {
  data = matrix(len);

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let gridI = Math.floor(i / value);
      let gridJ = Math.floor(j / value);

      for (let k = 0; k < 4; k++) {
        let gPos =
          greenOutStatus[k] === true
            ? path1[currentPositionIndex1[k]]
            : allGreen[k];
        if (
          greenOutStatus[k] !== 'Win' &&
          gPos &&
          gPos[0] === gridI &&
          gPos[1] === gridJ
        ) {
          data[i][j] = '😀';
        }

        let bPos =
          blueOutStatus[k] === true
            ? path2[currentPositionIndex2[k]]
            : allBlue[k];
        if (
          blueOutStatus[k] !== 'Win' &&
          bPos &&
          bPos[0] === gridI &&
          bPos[1] === gridJ
        ) {
          data[i][j] = '😁';
        }

        let yPos =
          yellowOutStatus[k] === true
            ? path3[currentPositionIndex3[k]]
            : allYellow[k];
        if (
          yellowOutStatus[k] !== 'Win' &&
          yPos &&
          yPos[0] === gridI &&
          yPos[1] === gridJ
        ) {
          data[i][j] = '🤣';
        }

        let rPos =
          redOutStatus[k] === true
            ? path4[currentPositionIndex4[k]]
            : allRed[k];
        if (
          redOutStatus[k] !== 'Win' &&
          rPos &&
          rPos[0] === gridI &&
          rPos[1] === gridJ
        ) {
          data[i][j] = '😎';
        }
      }
    }
  }
}
displaying(len);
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
    let gotiKatGai = gotiCollision(
      'green',
      path1[currentPositionIndex1[index]]
    );
    if (!gotiKatGai && diceValue !== 6) {
      currentPlayer = 'blue';
    }
    return;
  }
  isMoving = true;
  currentPositionIndex1[index]++;
  if (currentPositionIndex1[index] >= path1.length - 1) {
    greenOutStatus[index] = 'Win';
    countGreen++;
    isMoving = false;
    alert(`${countGreen} Green goti win hui`);
    winningState = true;
    setTimeout(() => {
      winningState = false;
    }, 2000);
    displaying(len);
    return;
  }
  displaying(len);
  setTimeout(() => moveOnPath1(steps - 1, index), 300);
}

function moveOnPath2(steps, index) {
  if (steps <= 0) {
    isMoving = false;
    let gotiKatGai = gotiCollision('blue', path2[currentPositionIndex2[index]]);
    if (!gotiKatGai && diceValue !== 6) {
      currentPlayer = 'yellow';
    }
    return;
  }
  isMoving = true;
  currentPositionIndex2[index]++;
  if (currentPositionIndex2[index] >= path2.length - 1) {
    blueOutStatus[index] = 'Win';

    countBlue++;
    isMoving = false;
    alert(` ${countBlue} Blue goti win hui `);
    winningState = true;
    setTimeout(() => {
      winningState = false;
    }, 2000);
    displaying(len);
    return;
  }
  displaying(len);
  setTimeout(() => moveOnPath2(steps - 1, index), 300);
}

function moveOnPath3(steps, index) {
  if (steps <= 0) {
    isMoving = false;
    let gotiKatGai = gotiCollision(
      'yellow',
      path3[currentPositionIndex3[index]]
    );
    if (!gotiKatGai && diceValue !== 6) {
      currentPlayer = 'red';
    }
    return;
  }
  isMoving = true;
  currentPositionIndex3[index]++;
  if (currentPositionIndex3[index] >= path3.length - 1) {
    yellowOutStatus[index] = 'Win';

    countYellow++;
    isMoving = false;
    alert(`${countYellow} Yellow goti win hui`);
    winningState = true;
    setTimeout(() => {
      winningState = false;
    }, 2000);
    displaying(len);
    return;
  }
  displaying(len);
  setTimeout(() => moveOnPath3(steps - 1, index), 300);
}

function moveOnPath4(steps, index) {
  if (steps <= 0) {
    isMoving = false;
    let gotiKatGai = gotiCollision('red', path4[currentPositionIndex4[index]]);
    if (!gotiKatGai && diceValue !== 6) {
      currentPlayer = 'green';
    }
    return;
  }
  isMoving = true;
  currentPositionIndex4[index]++;
  if (currentPositionIndex4[index] >= path4.length - 1) {
    redOutStatus[index] = 'Win';

    countRed++;
    isMoving = false;
    alert(`${countRed} Red goti win hui `);
    winningState = true;
    setTimeout(() => {
      winningState = false;
    }, 2000);
    displaying(len);
    return;
  }
  displaying(len);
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
  displaying(len);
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
  displaying(len);
}

function checkGameOver() {
  return (
    countGreen === 4 && countBlue === 4 && countYellow === 4 && countRed === 4
  );
}

//

function gotiCollision(myGotiColor, myGotiPosition) {
  if (positionCheck(myGotiPosition[0], myGotiPosition[1], starShape)) {
    return;
  }
  if (
    (myGotiPosition[0] === 6 && myGotiPosition[1] === 1) ||
    (myGotiPosition[0] === 1 && myGotiPosition[1] === 8) ||
    (myGotiPosition[0] === 8 && myGotiPosition[1] === 13) ||
    (myGotiPosition[0] === 13 && myGotiPosition[1] === 6)
  ) {
    return;
  }
  let gotiPlayer = [
    {
      color: 'green',
      path: path1,
      status: greenOutStatus,
      index: currentPositionIndex1,
    },
    {
      color: 'blue',
      path: path2,
      status: blueOutStatus,
      index: currentPositionIndex2,
    },
    {
      color: 'yellow',
      path: path3,
      status: yellowOutStatus,
      index: currentPositionIndex3,
    },
    {
      color: 'red',
      path: path4,
      status: redOutStatus,
      index: currentPositionIndex4,
    },
  ];
  for (let player of gotiPlayer) {
    if (player.color === myGotiColor) {
      return;
    }
    for (let i = 0; i < 4; i++) {
      if (player.status[i] === true) {
        let enemyPosition = player.path[player.index[i]];
        if (
          enemyPosition[0] === myGotiPosition[0] &&
          enemyPosition[1] === myGotiPosition[1]
        ) {
          player.status[i] = false;
          player.index[i] = 0;
          alert(`${myGotiColor} ne ${player.color} ki goti kaat di`);
          return true;
        }
      }
    }
  }
  return false;
}
// gotiCollision();

document.addEventListener('keydown', (e) => {
  console.log(e.code, 'is pressed');

  switch (e.code) {
    case 'Space':
      if (isMoving === true) return;
      let diceRoll = randomNumberOnDice();
      diceValue = diceRoll;
      changeTurn(diceRoll);
      if (checkGameOver()) {
        console.log('GAME OVER! sabhi goti gai home me .');
        return;
      }
      break;

    case 'Enter':
      diceValue = 0;
      resetGame();
      break;
  }
});

// setInterval(() => {
//   if (checkGameOver()) {
//     console.log('GAME OVER! sabhi goti gai  home me.');
//     return;
//   }
//   if (isMoving === false) {
//     let diceRoll = randomNumberOnDice();
//     console.log('value of diceRoll is:', diceRoll);
//     diceValue = diceRoll;
//     changeTurn(diceRoll);
//   }
// }, 100);

displaying(len);

// console.log(matrix(len));
