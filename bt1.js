let password = document.getElementById("password");
let eye = document.getElementById("eye");

eye.onclick = function () {
  if (password.type === "password") {
    password.type = "text";
    eye.textContent = "🙈";
  } else {
    password.type = "password";
    eye.textContent = "👁️";
  }
};