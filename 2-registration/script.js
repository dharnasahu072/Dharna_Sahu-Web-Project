const form = document.getElementById("form");
let roll = 204;
form.addEventListener("input", () => {
  const fields = [...form.querySelectorAll("input:not([type=radio]), select")];
  let done = fields.filter(f => f.value !== "").length;
  if (form.querySelector("input[type=radio]:checked")) done++;
  document.getElementById("bar").value = done;
});
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const course = document.getElementById("course").value;
  const row = document.getElementById("list").insertRow();
  [name, roll, course].forEach(v => row.insertCell().textContent = v);
  const pass = document.getElementById("pass");
  pass.hidden = false;
  pass.textContent = "Registered: " + name + ", roll number " + roll + ", " + course;
  roll++;
  form.reset();
  document.getElementById("bar").value = 0;
});
