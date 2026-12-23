document.getElementById("hello").onclick = () => {
  document.getElementById("msg").textContent = "Hello! Thanks for visiting.";
};
const theme = document.getElementById("theme");
theme.onclick = () => {
  const dark = document.body.classList.toggle("dark");
  theme.textContent = dark ? "Light mode" : "Dark mode";
};
