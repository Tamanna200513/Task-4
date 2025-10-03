let products = [
  { name: "Phone", category: "electronics", price: 200 },
  { name: "Laptop", category: "electronics", price: 800 },
  { name: "Shirt", category: "clothes", price: 40 },
  { name: "Jeans", category: "clothes", price: 60 }
];

function displayProducts(items) {
  const list = document.getElementById("productList");
  list.innerHTML = "";
  items.forEach(p => {
    list.innerHTML += `<div class="product">
        <h3>${p.name}</h3>
        <p>Category: ${p.category}</p>
        <p>Price: $${p.price}</p>
      </div>`;
  });
}

function filterProducts() {
  const category = document.getElementById("filterCategory").value;
  let filtered = products;
  if (category !== "all") {
    filtered = products.filter(p => p.category === category);
  }
  displayProducts(filtered);
}

function sortProducts() {
  const option = document.getElementById("sortOption").value;
  let sorted = [...products];

  if (option === "priceLow") sorted.sort((a, b) => a.price - b.price);
  if (option === "priceHigh") sorted.sort((a, b) => b.price - a.price);

  displayProducts(sorted);
}

displayProducts(products);