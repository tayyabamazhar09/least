const products = [
  {
    name: "Floral Sleeveless Kurta",
    type: "stitched",
    category: "Ready to wear",
    price: 6490,
    art: "dress",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw81c7444e/images/hi-res/1-26-328-a-h1_multi_1.jpg",
    tone: "linear-gradient(145deg, #e9d8c6, #c7d0bd)",
    garment: "linear-gradient(145deg, #f2ece2, #8fa57e)",
    colors: ["#f2ece2", "#8fa57e", "#c8897c", "#212326"],
  },
  {
    name: "Cambric Floral Shalwar",
    type: "stitched",
    category: "Ready to wear",
    price: 3290,
    art: "suit",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw4d3d26e6/images/hi-res/1-26-328-b-h1_multi_1.jpg",
    tone: "linear-gradient(145deg, #d9e8ef, #e9d7de)",
    garment: "linear-gradient(145deg, #c2dce7, #bf7f91)",
    colors: ["#c2dce7", "#bf7f91", "#efe3d5", "#4a563e"],
  },
  {
    name: "Floral V-Neck Kurta",
    type: "stitched",
    category: "Ready to wear",
    price: 5990,
    art: "dress",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw44ba349b/images/hi-res/1-26-328-a-f1_multi_1.jpg",
    tone: "linear-gradient(145deg, #eee1cc, #d4b894)",
    garment: "linear-gradient(145deg, #fff0d5, #b17a4e)",
    colors: ["#fff0d5", "#b17a4e", "#7f8f84", "#1f2d32"],
  },
  {
    name: "Solid Cambric Shalwar",
    type: "unstitched",
    category: "Printed fabric",
    price: 2490,
    art: "fabric",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw14383c0c/images/hi-res/1-26-328-b-f1_multi_1.jpg",
    tone: "linear-gradient(145deg, #d7d1c5, #45515c)",
    garment: "linear-gradient(145deg, #596979, #171b1f)",
    colors: ["#596979", "#171b1f", "#b99d68", "#e9d3d0"],
  },
  {
    name: "Green Cambric Kurta",
    type: "unstitched",
    category: "Unstitched set",
    price: 4890,
    art: "fabric",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw5c39c08e/images/hi-res/1-26-328-a-e1_multi_1.jpg",
    tone: "linear-gradient(145deg, #cbd9ce, #f2eadb)",
    garment: "linear-gradient(145deg, #c9dac7, #5f7858)",
    colors: ["#c9dac7", "#5f7858", "#f2eadb", "#a25a48"],
  },
  {
    name: "Solid Green Pants",
    type: "unstitched",
    category: "Unstitched set",
    price: 1990,
    art: "fabric",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw17f5e781/images/hi-res/1-26-328-b-e1_multi_1.jpg",
    tone: "linear-gradient(145deg, #cbd9ce, #f2eadb)",
    garment: "linear-gradient(145deg, #c9dac7, #5f7858)",
    colors: ["#c9dac7", "#5f7858", "#f2eadb", "#a25a48"],
  },
  {
    name: "Cambric Navy Kurta",
    type: "stitched",
    category: "Ready to wear",
    price: 5490,
    art: "dress",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dwbda11db8/images/hi-res/1-26-328-a-a1_multi_1.jpg",
    tone: "linear-gradient(145deg, #cbd9ef, #d7e0ef)",
    garment: "linear-gradient(145deg, #1b2f4c, #0a1424)",
    colors: ["#1b2f4c", "#0a1424", "#e2a9b2", "#efe1cc"],
  },
  {
    name: "Black Cambric Kurta",
    type: "stitched",
    category: "Ready to wear",
    price: 5790,
    art: "dress",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dwd8c549dd/images/hi-res/1-26-328-a-b1_multi_1.jpg",
    tone: "linear-gradient(145deg, #d3d3d3, #efefef)",
    garment: "linear-gradient(145deg, #111111, #333333)",
    colors: ["#111111", "#333333", "#e0b38c", "#ffffff"],
  },
  {
    name: "Maroon Cambric Kurta",
    type: "stitched",
    category: "Ready to wear",
    price: 5290,
    art: "dress",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw2f7dd47b/images/hi-res/1-26-328-a-c1_multi_1.jpg",
    tone: "linear-gradient(145deg, #eedbd8, #e5c5c0)",
    garment: "linear-gradient(145deg, #7c1a2e, #4c0c17)",
    colors: ["#7c1a2e", "#4c0c17", "#f5e8d9", "#cdab80"],
  },
  {
    name: "Floral Cambric Shalwar",
    type: "stitched",
    category: "Ready to wear",
    price: 3490,
    art: "suit",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw4b10e62b/images/hi-res/1-26-328-b-a1_multi_1.jpg",
    tone: "linear-gradient(145deg, #e7ddf2, #d1c0e8)",
    garment: "linear-gradient(145deg, #8a6fb7, #5c4587)",
    colors: ["#8a6fb7", "#5c4587", "#e7ddf2", "#ffffff"],
  },
  {
    name: "Cambric V-Neck Kurta",
    type: "unstitched",
    category: "Unstitched set",
    price: 4290,
    art: "fabric",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw271eda12/images/hi-res/1-26-233-a-c1_multi_1.jpg",
    tone: "linear-gradient(145deg, #dfebd8, #c4dbb7)",
    garment: "linear-gradient(145deg, #5b8745, #355323)",
    colors: ["#5b8745", "#355323", "#dfebd8", "#e3bfa8"],
  },
  {
    name: "Short Cambric Kurta",
    type: "unstitched",
    category: "Unstitched set",
    price: 3990,
    art: "fabric",
    image: "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dwb135d94c/images/hi-res/1-26-233-a-f1_multi_1.jpg",
    tone: "linear-gradient(145deg, #e9dbce, #cfa98b)",
    garment: "linear-gradient(145deg, #ab7042, #7a4621)",
    colors: ["#ab7042", "#7a4621", "#e9dbce", "#1b2838"],
  },
];

const grid = document.querySelector("#productGrid");
const filters = document.querySelectorAll(".filter");
const cartButton = document.querySelector(".cart-button");
const cartPanel = document.querySelector(".cart-panel");
const closeCart = document.querySelector(".close-cart");
const shade = document.querySelector(".page-shade");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");

let activeFilter = "all";
const cart = [];

const formatPrice = (value) => `PKR ${value.toLocaleString("en-PK")}`;

function productMarkup(product, index) {
  const swatches = product.colors
    .map((color) => `<span class="swatch" style="background:${color}" title="${color}"></span>`)
    .join("");

  return `
    <article class="product-card" data-type="${product.type}">
      <div class="product-art" style="--tone:${product.tone}">
        <img class="product-photo" src="${product.image}" alt="${product.name}" loading="eager" />
        <div class="${product.art} art-${index}" style="--garment:${product.garment}"></div>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>${product.type}</span>
        </div>
        <h3>${product.name}</h3>
        <p class="price">${formatPrice(product.price)}</p>
        <div class="swatches" aria-label="Available colors">${swatches}</div>
        <button class="add-button" type="button" data-index="${index}">Add to bag</button>
      </div>
    </article>
  `;
}

function renderProducts() {
  grid.innerHTML = products
    .map((product, index) => ({ product, index }))
    .filter(({ product }) => activeFilter === "all" || product.type === activeFilter)
    .map(({ product, index }) => productMarkup(product, index))
    .join("");
}

function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  shade.hidden = false;
}

function closeCartPanel() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  shade.hidden = true;
}

function renderCart() {
  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = formatPrice(total);

  if (!cart.length) {
    cartItems.innerHTML = `<p class="empty">Your bag is ready for soft colors, clean cuts, and a little drama.</p>`;
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <article class="cart-line">
          <div class="cart-thumb" style="--tone:${item.tone}; --garment:${item.garment}">
            <span></span>
          </div>
          <div>
            <h3>${item.name}</h3>
            <p>${item.type} - ${formatPrice(item.price)}</p>
          </div>
          <strong>x1</strong>
        </article>
      `
    )
    .join("");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => filter.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  cart.push(products[Number(button.dataset.index)]);
  renderCart();
  openCart();
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartPanel);
shade.addEventListener("click", closeCartPanel);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCartPanel();
});

renderProducts();
renderCart();
