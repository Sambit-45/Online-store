const products = [
    {
        id: 1,
        name: "Product 1",
        category: "electronics",
        price: 500,
        rating: 4.5,
        image: "https://example.com/product1.jpg",
    },
    {
        id: 2,
        name: "Product 2",
        category: "fashion",
        price: 200,
        rating: 3.8,
        image: "https://example.com/product2.jpg",
    },
    // Add more product data
];

// Function to generate product cards
function generateProductCards(products) {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    products.forEach((product) => {
        const productCard = document.createElement("div");
        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p class="price">₹${product.price}</p>
            <p class="rating">${"★".repeat(Math.floor(product.rating))}</p>
            <button>Add to Cart</button>
        `;

        productList.appendChild(productCard);
    });
}

generateProductCards(products);

// Filter and sort functionality
document.getElementById("apply-filters").addEventListener("click", () => {
    const category = document.querySelector("nav a.active")?.dataset.category;
    const priceRange = document.getElementById("price-range").value;
    const sortBy = document.getElementById("sort-by").value;

    let filteredProducts = products;

    if (category && category !== "all") {
        filteredProducts = filteredProducts.filter((product) => product.category === category);
    }

    if (priceRange) {
        filteredProducts = filteredProducts.filter((product) => product.price <= priceRange);
    }

    if (sortBy === "price-asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    generateProductCards(filteredProducts);
});