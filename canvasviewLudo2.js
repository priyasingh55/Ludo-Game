const canvasdom = document.querySelector('canvas');
const ctx = canvasdom.getContext('2d');

{
  let size = canvasdom.width / len;
  console.log(canvasdom.width);
  console.log(size);

  console.log(data.length);

  const render = () => {
    ctx.clearRect(0, 0, canvasdom.width, canvasdom.height);

    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data.length; j++) {
        let newI = Math.floor(i / value);
        let newJ = Math.floor(j / value);

        if (positionCheck(newI, newJ, oneGreen)) ctx.fillStyle = 'green';
        else if (positionCheck(newI, newJ, twoBlue)) ctx.fillStyle = 'blue';
        else if (positionCheck(newI, newJ, threeyellow))
          ctx.fillStyle = 'yellow';
        else if (positionCheck(newI, newJ, fourRed)) ctx.fillStyle = 'red';
        else if (positionCheck(newI, newJ, starPositions))
          ctx.fillStyle = '#E0E0E0';
        else if (
          positionCheck(newI, newJ, grid1) ||
          positionCheck(newI, newJ, grid2) ||
          positionCheck(newI, newJ, grid3) ||
          positionCheck(newI, newJ, grid4)
        ) {
          ctx.fillStyle = '#D8D8D8';
        } else if (positionCheck(newI, newJ, g1)) ctx.fillStyle = '#339900';
        else if (positionCheck(newI, newJ, b1)) ctx.fillStyle = '#6495ED';
        else if (positionCheck(newI, newJ, y1)) ctx.fillStyle = '#FDDA0D';
        else if (positionCheck(newI, newJ, r1)) ctx.fillStyle = '#FA5F55';
        else if (data[i][j] === '💚') ctx.fillStyle = 'green';
        else if (data[i][j] === '💙') ctx.fillStyle = 'blue';
        else if (data[i][j] === '❤️') ctx.fillStyle = 'red';
        else if (data[i][j] === '💛') ctx.fillStyle = 'yellow';
        else if (data[i][j] === '^') ctx.fillStyle = diceColor;
        else ctx.fillStyle = 'white';

        ctx.fillRect(j * size, i * size, size, size);

        let gotiColor = {
          '😀': 'green',
          '😁': 'blue',
          '🤣': 'yellow',
          '😎': 'red',
        };
        if (gotiColor[data[i][j]]) {
          ctx.fillStyle = gotiColor[data[i][j]];
          ctx.beginPath();
          let centerX = j * size + size / 2;
          let centerY = i * size + size / 2;
          let radius = size / 2.5;
          ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    }

    // Grid lines
    ctx.beginPath();
    ctx.strokeStyle = 'gray';
    ctx.lineWidth = 3;
    for (let i = 0; i <= canvasdom.width; i += canvasdom.width / len) {
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvasdom.height);
      ctx.moveTo(0, i);
      ctx.lineTo(canvasdom.width, i);
    }
    ctx.stroke();
  };

  function showWinnerMessageOncanvas() {
    ctx.clearRect(0, 0, canvasdom.width, canvasdom.height);
    ctx.fillStyle = '#3d85c6';
    ctx.fillRect(0, 0, canvasdom.width, canvasdom.height);
    ctx.fillStyle = '#c90076';
    ctx.font = 'bold 200px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`WINNER`, 500, 500);
  }

  // winningState = true;
  const rendercallback = () => {
    // render();
    if (winningState === true) {
      showWinnerMessageOncanvas();
    } else {
      render();
    }
    requestAnimationFrame(rendercallback);
  };
  displaying(len);
  rendercallback();
}
