let display = document.getElementById('matrix');
display.innerHTML = matrixConversion(matrix(size));

function render() {
  let matrixToString = matrixConversion(data);
  display.innerHTML = matrixToString;
  document.getElementById('score').innerHTML = `score is :` + count;
}
render();
