const a = document.getElementById("a"), b = document.getElementById("b");
const out = document.getElementById("result");
let active = a, op = "";
a.onfocus = () => active = a;
b.onfocus = () => active = b;
document.querySelectorAll("#keys button").forEach(btn => btn.onclick = () => {
  const k = btn.textContent;
  if (k === "C") { a.value = b.value = ""; op = ""; active = a; out.textContent = "0"; }
  else if (k === "=") calculate();
  else if ("+-x/".includes(k)) { op = k; active = b; out.textContent = a.value + " " + k; }
  else active.value += k;
});
function calculate() {
  const x = Number(a.value), y = Number(b.value);
  if (!op || a.value === "" || b.value === "" || isNaN(x) || isNaN(y)) out.textContent = "Enter two numbers and an operation";
  else if (op === "/" && y === 0) out.textContent = "Cannot divide by zero";
  else out.textContent = op === "+" ? x + y : op === "-" ? x - y : op === "x" ? x * y : x / y;
}
