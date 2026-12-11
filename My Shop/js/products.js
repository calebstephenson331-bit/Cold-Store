// FIX LATER (prices): every price below is a placeholder in Ghana cedis. Replace with Frost Haven's real prices.
// Product image paths point to the matching files in the images folder.
const PRODUCTS = [
  // ----- Fish -----
  { id: 1, name: "Whole Tilapia", category: "Fish", price: 85,
    hue: 195, image: "images/Whole%20Tilapia.jfif", featured: true, description: "Cleaned and frozen, about 1kg pack." },
  { id: 2, name: "Mackerel (Kpanla)", category: "Fish", price: 70,
    hue: 205, image: "images/Mackerel(Kpanla).jfif", featured: false, description: "Whole frozen mackerel, 1kg pack." },
  { id: 3, name: "Frozen Herring", category: "Fish", price: 60,
    hue: 215, image: "images/Frozen%20Herring.jpg", featured: false, description: "Frozen herring, 1kg pack." },
  { id: 4, name: "Jumbo Shrimp", category: "Fish", price: 95,
    hue: 12, image: "images/Jumbo%20Shrimp.jfif", featured: true, description: "Peeled frozen shrimp, 500g pack." },

  // ----- Chicken -----
  { id: 5, name: "Whole Chicken", category: "Chicken", price: 140,
    hue: 42, image: "images/Whole%20Chicken.jfif", featured: true, description: "Frozen whole bird, about 2kg." },
  { id: 6, name: "Chicken Drumsticks", category: "Chicken", price: 75,
    hue: 30, image: "images/Chicken%20Drumsticks.jpg", featured: true, description: "Frozen drumsticks, 1kg pack." },
  { id: 7, name: "Chicken Wings", category: "Chicken", price: 70,
    hue: 36, image: "images/Chicken%20Wings.jpg", featured: false, description: "Frozen wings, 1kg pack." },
  { id: 8, name: "Chicken Gizzards", category: "Chicken", price: 55,
    hue: 24, image: "images/Chicken%20Gizzards.jpg", featured: false, description: "Cleaned gizzards, 1kg pack." },

  // ----- Meat -----
  { id: 9, name: "Beef Cuts", category: "Meat", price: 120,
    hue: 355, image: "images/Beef%20Cuts.jfif", featured: false, description: "Boneless frozen beef cuts, 1kg pack." },
  { id: 10, name: "Pork Ribs", category: "Meat", price: 100,
    hue: 5, image: "images/Pork%20Ribs.jpg", featured: false, description: "Frozen pork ribs, 1kg pack." },
  { id: 11, name: "Turkey Tails", category: "Meat", price: 90,
    hue: 18, image: "images/Turkey%20Tails.jpg", featured: false, description: "Frozen turkey tails, 1kg pack." },
  { id: 12, name: "Beef Sausages", category: "Meat", price: 45,
    hue: 345, image: "images/Beef%20Sausages_.jfif", featured: false, description: "Frozen sausages, 500g pack." },

  // ----- Sides -----
  { id: 13, name: "Mixed Vegetables", category: "Sides", price: 35,
    hue: 120, image: "images/Mixed%20Vegetables.jpg", featured: false, description: "Frozen carrots, peas and corn, 1kg." },
  { id: 14, name: "French Fries", category: "Sides", price: 40,
    hue: 50, image: "images/French%20Fries.jpg", featured: false, description: "Straight-cut frozen fries, 1kg." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}