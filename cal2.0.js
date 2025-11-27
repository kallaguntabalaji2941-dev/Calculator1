const resultEl = document.getElementById("result");
const historyList = document.getElementById("historyList");

// Load history from localStorage
function loadHistory() {
  const history = JSON.parse(localStorage.getItem("calcHistory")) || [];
  historyList.innerHTML = history.map(item => `<li>${item}</li>`).join('');
}

// Run when the page loads
window.onload = loadHistory;

function calc(op) {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    alert("Enter both numbers!");
    return;
  }

  let res;
  if (op === '+') res = n1 + n2;
  else if (op === '-') res = n1 - n2;
  else if (op === '*') res = n1 * n2;
  else if (op === '/') res = n2 !== 0 ? n1 / n2 : "Error";

  resultEl.textContent = "Result: " + res;

  const history = JSON.parse(localStorage.getItem("calcHistory")) || [];
  history.push(`${n1} ${op} ${n2} = ${res}`);
  localStorage.setItem("calcHistory", JSON.stringify(history));

  loadHistory();
}

function clearHistory() {
  localStorage.removeItem("calcHistory");
  loadHistory();
}
