document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("shop-grid");
  const search = document.getElementById("product-search");
  const categoryFilter = document.getElementById("category-filter");
  const resultsCount = document.getElementById("results-count");

  CATEGORIES.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  const requestedCategory = new URLSearchParams(window.location.search).get("category");
  if (CATEGORIES.includes(requestedCategory)) categoryFilter.value = requestedCategory;

  function render() {
    const term = search.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const matches = PRODUCTS.filter(product =>
      (!category || product.category === category) &&
      (!term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term))
    );

    grid.innerHTML = matches.length
      ? matches.map(productCard).join("")
      : `<p class="cart-empty">No products match your search.</p>`;
    resultsCount.textContent = `${matches.length} ${matches.length === 1 ? "item" : "items"}`;
  }

  search.addEventListener("input", render);
  categoryFilter.addEventListener("change", render);
  render();
});