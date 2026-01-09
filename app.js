const productList = document.getElementById("productList");

const products = [
    { name: "Fresh Salmon", price: "$12", img: "https://themewagon.github.io/organic/images/product-thumb-6.png" },
    { name: "Organic Baby Spinach", price: "$10", img: "https://themewagon.github.io/organic/images/product-thumb-4.png" },
    { name: "Milk Bottle", price: "$5", img: "https://themewagon.github.io/organic/images/product-thumb-9.png" },
    { name: "Cheese", price: "$7", img: "https://themewagon.github.io/organic/images/product-thumb-3.png" },
    { name: "wheat sandwich bread", price:"$8", img: "https://themewagon.github.io/organic/images/product-thumb-1.png"},
    { name: "whole grain oatmeal", price:"$50", img: "https://themewagon.github.io/organic/images/product-thumb-2.png"}
];

// Render products dynamically
products.forEach(p => {
    productList.innerHTML += `
        <div class="product-box">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.price}</p>
        </div>
    `;
});
