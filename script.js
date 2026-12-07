// Modifiez les informations et les liens des images dans cette liste.
const products = [
  {
    id: 1,
    name: "Ordinateur portable",
    category: "Ordinateurs",
    description: "Rapide, léger et prêt pour vos projets.",
    price: 325000,
    badge: "POPULAIRE",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85",
    icon: "PC"
  },
  {
    id: 2,
    name: "Smartphone",
    category: "Téléphones",
    description: "Un écran superbe, toute la journée.",
    price: 189000,
    badge: "NOUVEAU",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85",
    icon: "TEL"
  },
  {
    id: 3,
    name: "Écouteurs sans fil",
    category: "Audio",
    description: "Votre musique, en toute liberté.",
    price: 28000,
    badge: "TOP VENTE",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",
    icon: "AUDIO"
  },
  {
    id: 4,
    name: "Chargeur rapide",
    category: "Accessoires",
    description: "Plus d’énergie, moins d’attente.",
    price: 9500,
    badge: "ESSENTIEL",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=85",
    icon: "USB"
  },
  {
    id: 5,
    name: "Télévision connectée",
    category: "Télévisions",
    description: "Vos films en grand format.",
    price: 249000,
    badge: "COUP DE CŒUR",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=85",
    icon: "TV"
  },
  {
    id: 6,
    name: "Casque audio",
    category: "Audio",
    description: "Un son immersif et confortable.",
    price: 42000,
    badge: "CONFORT",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",
    icon: "SON"
  },
  {
    id: 7,
    name: "Tablette tactile",
    category: "Téléphones",
    description: "Le compagnon idéal au quotidien.",
    price: 145000,
    badge: "POLYVALENT",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85",
    icon: "TAB"
  },
  {
    id: 8,
    name: "Souris sans fil",
    category: "Accessoires",
    description: "Précise, pratique et sans câble.",
    price: 12000,
    badge: "PRATIQUE",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=85",
    icon: "PC"
  }
];

let selectedCategory = "Tous";
let cartCount = 0;
let toastTimer;

const grid = document.querySelector("#product-grid");
const search = document.querySelector("#search");
const noResults = document.querySelector("#no-results");
const categories = document.querySelector("#categories");
const cartCountLabel = document.querySelector("#cart-count");
const toast = document.querySelector("#toast");

const formatPrice = (price) =>
  `${new Intl.NumberFormat("fr-FR").format(price)} FCFA`;

function renderProducts() {
  const query = search.value.trim().toLocaleLowerCase("fr");

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "Tous" ||
      product.category === selectedCategory;

    const searchableText =
      `${product.name} ${product.category} ${product.description}`
        .toLocaleLowerCase("fr");

    const matchesQuery = searchableText.includes(query);

    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card" data-image="${product.image}">
      <div class="product-image-wrap">
        <div class="image-placeholder" aria-hidden="true">
          ${product.icon}
        </div>

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.display='none'"
          onload="this.closest('.product-card').classList.add('has-image')"
        >

        <span class="product-tag">${product.badge}</span>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>

          <button
            class="add-button"
            data-add="${product.id}"
            aria-label="Ajouter ${product.name} au panier"
          >+</button>
        </div>
      </div>
    </article>
  `).join("");

  noResults.hidden = visibleProducts.length > 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

categories.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  categories.querySelectorAll(".category").forEach((item) => {
    item.classList.toggle("active", item === button);
  });

  renderProducts();
});

search.addEventListener("input", renderProducts);

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  const product = products.find(
    (item) => item.id === Number(button.dataset.add)
  );

  cartCount += 1;
  cartCountLabel.textContent = cartCount;

  showToast(`${product.name} ajouté au panier`);
});

document.querySelector("#cart-button").addEventListener("click", () => {
  const message = cartCount
    ? `Votre panier contient ${cartCount} article${cartCount > 1 ? "s" : ""}.`
    : "Votre panier est encore vide.";

  showToast(message);
});

document.querySelector("#filter-button").addEventListener("click", () => {
  categories.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

renderProducts();