let products = [
  { name: "iPhone 13", category: "phone" },
  { name: "Samsung S22", category: "phone" },
  { name: "MacBook Pro", category: "laptop" },
  { name: "Dell XPS", category: "laptop" }
];

let category = document.getElementById("category");
let btn = document.getElementById("btn");
let list = document.getElementById("list");

function showProducts(arr) {
  list.innerHTML = "";
  arr.forEach(p => {
    list.innerHTML += `<div class="product">${p.name}</div>`;
  });
}

showProducts(products);

btn.onclick = function () {
  let value = category.value;

  if (value === "all") {
    showProducts(products);
  } else {
    let filtered = products.filter(p => p.category === value);
    showProducts(filtered);
  }
};