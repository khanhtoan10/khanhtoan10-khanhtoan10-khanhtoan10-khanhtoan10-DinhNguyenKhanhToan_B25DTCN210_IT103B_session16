let products = [
  { name: "iPhone 13" },
  { name: "Samsung S22" },
  { name: "MacBook Pro" },
  { name: "Dell XPS" }
];

let search = document.getElementById("search");
let list = document.getElementById("list");

function showProducts(arr) {
  list.innerHTML = "";
  arr.forEach(p => {
    list.innerHTML += `<div class="product">${p.name}</div>`;
  });
}

showProducts(products);

search.oninput = function () {
  let keyword = search.value.toLowerCase();

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(keyword)
  );

  showProducts(filtered);
};