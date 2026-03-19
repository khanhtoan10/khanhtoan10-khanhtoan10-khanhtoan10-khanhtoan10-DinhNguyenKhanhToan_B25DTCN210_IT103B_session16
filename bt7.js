const products = [
    { id: 1, name: "Điện thoại Samsung Galaxy A54", price: 7490000, img: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTThOHUQ9bIux5ViulF5mXDNQ9KLnOqsEIMWmoAVw5nT2ruFyff" },
    { id: 2, name: "Laptop Dell Inspiron 15", price: 15990000, img: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTdKztTzdoFD17YYeMXWNwlb4foqML0IWL02m4KcLLbj60NNILx" },
    { id: 3, name: "Tai nghe AirPods Pro", price: 4990000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA7FKnewnPS9YzN3-ZptnCVeIq1p2PZAOLrQ&s" },
    { id: 4, name: "Đồng hồ thông minh Apple Watch", price: 8990000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlHFYXf1uZKRD5jsRip2k6NXkO3cr0sQUobw&s" },
    { id: 5, name: "Máy ảnh Canon EOS M50", price: 12490000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpIAYAHDX_8kpRoPP1jJoy4ku1L7zhtdJdqg&s" },
    { id: 6, name: "Loa Bluetooth JBL Flip 5", price: 2190000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCrF2Db829jXUtOCMcRXxUWvqQaASZqUxNmQ&s" },
    { id: 7, name: "Bàn phím cơ Logitech G Pro", price: 2490000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_BkkgAco-Qm_L70n9_KoyFoFfO79dNGxzxw&s" },
    { id: 8, name: "Chuột không dây Logitech MX Master", price: 1890000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq7JaTGED9aOsZUXGoSahS4F8liBN4K5SJjA&s" }
];

let cart = [];

function formatCurrency(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}" class="product-image">
            <div class="product-name">${product.name}</div>
            <div class="product-price">${formatCurrency(product.price)}</div>
            <button class="btn-add" onclick="addToCart(${product.id})">Thêm vào giỏ hàng</button>
        `;
        grid.appendChild(card);
    });
}

window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    renderCart();
};

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyMsg = document.getElementById('empty-cart-msg');
    const totalElement = document.getElementById('cart-total');
    
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
        cart.forEach(item => {
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <div style="flex: 1;">${item.name} <b>(x${item.quantity})</b></div>
                <div style="color: #d32f2f; font-weight: bold;">${formatCurrency(item.price * item.quantity)}</div>
            `;
            cartItemsContainer.appendChild(li);
            total += item.price * item.quantity;
        });
    }
    
    totalElement.textContent = formatCurrency(total);
}

renderProducts();