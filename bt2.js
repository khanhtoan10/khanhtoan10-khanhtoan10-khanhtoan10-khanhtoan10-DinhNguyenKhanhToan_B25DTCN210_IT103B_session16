let text = document.getElementById("text");
let btn = document.getElementById("btn");
let result = document.getElementById("result");

btn.onclick = function () {
  let length = text.value.length;
  result.innerText = "Số ký tự: " + length;
};