const searchInput = document.querySelector("#search-input");
const productList = document.querySelector("#product-list");

const products = [
    "Laptop",
    "Mouse",
    "Monitor",
    "Headphones",
    "Smartphone",
    "Tablet",
    "Microphone"
];

function renderProducts(productArray) {
    productList.innerHTML = "";

    productArray.forEach((product) => {
        const li = document.createElement("li");
        li.textContent = product;
        productList.appendChild(li);
    });
}

function searchProducts() {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter((product) =>
        product.toLowerCase().includes(searchText)
    );

    renderProducts(filteredProducts);
}

searchInput.addEventListener("input", searchProducts);

renderProducts(products);