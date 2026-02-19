const canvasdom = document.querySelector('canvas');
const ctx = canvasdom.getContext('2d');

console.log(data);

{
  const render = () => {
    ctx.clearRect(0, 0, 400, 400);
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data.length; j++) {
        if (data[i][j] === '#') {
          ctx.fillStyle = '#D8D8D8';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '👽') {
          ctx.fillStyle = '#339900';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '⚽') {
          ctx.fillStyle = '#6495ED';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '👌') {
          ctx.fillStyle = '	#FDDA0D';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '🔴') {
          ctx.fillStyle = '#FA5F55';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '%') {
          ctx.fillStyle = 'green';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '~') {
          ctx.fillStyle = 'blue';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '@') {
          ctx.fillStyle = 'yellow';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '`') {
          ctx.fillStyle = 'red';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '!') {
          ctx.fillStyle = 'white';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '*') {
          ctx.fillStyle = '	#E0E0E0';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '😀') {
          ctx.fillStyle = '	#355E3B';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '😁') {
          ctx.fillStyle = '	#0047AB';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '😎') {
          ctx.fillStyle = '	#D22B2B';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '🤣') {
          ctx.fillStyle = '		#FFBF00';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '💚') {
          ctx.fillStyle = 'green';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '💙') {
          ctx.fillStyle = 'blue';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '❤️') {
          ctx.fillStyle = 'red';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '💛') {
          ctx.fillStyle = 'yellow';
          ctx.fillRect(j, i, 1, 1);
        } else if (data[i][j] === '^') {
          ctx.fillStyle = diceColor;
          ctx.fillRect(j, i, 1, 1);
        }
      }
    }
  };

  // function showWinnerMessageOncanvas() {
  //   ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  //   ctx.fillRect(0, 0, 400, 400);
  //   //W
  //   ctx.fillStyle = 'green';
  //   ctx.fillRect(50, 180, 60, 60);
  //   ctx.strokeStyle = 'red';
  //   ctx.lineWidth = 4;
  //   ctx.beginPath();
  //   ctx.moveTo(52, 182);
  //   ctx.lineTo(52, 238);
  //   ctx.lineTo(70, 215);
  //   ctx.lineTo(90, 238);
  //   ctx.lineTo(115, 182);
  //   ctx.lineTo(115, 238);
  //   ctx.stroke();
  // }
  // winningState=true;
  function showWinnerMessageOncanvas() {
    ctx.clearRect(0, 0, 400, 400);
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(0, 0, 15, 15);

    ctx.fillStyle = 'red';
    ctx.font = ' 8px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WIN', 7.5, 7.5);
  }

  const rendercallback = () => {
    render();
    if (winningState === true) {
      showWinnerMessageOncanvas();
    }
    requestAnimationFrame(rendercallback);
  };
  displaying();
  rendercallback();
}
