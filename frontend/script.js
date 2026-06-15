// STEP 1: Fetch products from backend
fetch("http://localhost:5000/api/products")
  .then(res => res.json())
  .then(data => {
    console.log(data); // check in console

    displayProducts(data);
  });

// STEP 2: Show products on page
function displayProducts(products) {
  const container = document.getElementById("products");

  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>Price: ₹${product.price}</p>
      <button>Add to Cart</button>
    `;

    container.appendChild(div);
  });
}