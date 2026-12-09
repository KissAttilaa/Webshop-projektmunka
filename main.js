fetch("/header.html") // betölti az oldalt
    .then(response => response.text()) // a fetch amikor visszaad egy 
    .then(data => {
        document.getElementById("js-navbar").innerHTML = data;
    })
    .catch(error => console.error("Hiba a menü betöltődésekor!", error));


fetch("/footer.html") // betölti az oldalt
    .then(response => response.text()) // a fetch amikor visszaad egy 
    .then(data => {
        document.getElementById("js-footer").innerHTML = data;
    })
    .catch(error => console.error("Hiba a menü betöltődésekor!", error));



const productListElement = document.querySelector("#products-list");
const statusElement = document.querySelector("#status-message");
const sortElement = document.querySelector("#sort-select");

let products = []



async function loadproducts() {
    const response = await fetch("/api/products");
    products = await response.json();
    console.log(products)

    if (products.length == 0) {
        statusElement.innerHTML = ("✖ Nincs megjeleníthető adat! ✖");
    }
    else {
        statusElement.innerHTML = ("✔ Adatok betöltése sikeres! ✔");
    }
    renderCards();
}

function renderCards(categorie = "all", searchFilter = "none") {
  productListElement.innerHTML = "";

  const normalizedCategory = categorie.toLowerCase();
  const normalizedSearch =
    searchFilter === "none"
      ? ""
      : searchFilter.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      normalizedCategory === "all" ||
      product.category.toLowerCase() === normalizedCategory;

    const searchableText = `
      ${product.name}
      ${product.brand}
      ${product.category}
      ${product.color}
    `.toLowerCase();

    const matchesSearch =
      normalizedSearch === "" ||
      searchableText.includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  filteredProducts.forEach((product) => {
    const div = document.createElement("div");

    const formattedPrice = new Intl.NumberFormat("hu-HU").format(
      product.price_huf
    );

    const sizesHtml = product.sizes
      .map((size) => {
        return `
          <button
            class="pcard-product-card__size"
            type="button"
            data-size="${size}"
            aria-label="${size}-es méret kiválasztása"
          >
            ${size}
          </button>
        `;
      })
      .join("");

    div.innerHTML = `
      <div
        class="pcard-product-card"
        data-product-id="${product.id}"
      >
        <div class="pcard-product-card__image-wrapper">
          <span class="pcard-product-card__badge">
            ${product.brand}
          </span>

          <button
            class="pcard-product-card__favorite"
            type="button"
            aria-label="${product.name} hozzáadása a kedvencekhez"
            data-action="favorite"
          >
            ♡
          </button>

          <div class="pcard-product-card__image-placeholder">
            <span class="pcard-product-card__image-placeholder-text">
              ${product.category}
            </span>
          </div>
        </div>

        <div class="pcard-product-card__content">
          <p class="pcard-product-card__category">
            ${product.category}
          </p>

          <h3 class="pcard-product-card__title">
            ${product.name}
          </h3>

          <p class="pcard-product-card__brand">
            Márka: ${product.brand}
          </p>

          <div class="pcard-product-card__details">
            <span class="pcard-product-card__color">
              Szín: ${product.color}
            </span>

            <span class="pcard-product-card__price">
              ${formattedPrice} Ft
            </span>
          </div>

          <div class="pcard-product-card__sizes">
            <span class="pcard-product-card__sizes-label">
              Méret:
            </span>

            <div class="pcard-product-card__size-list">
              ${sizesHtml}
            </div>
          </div>

          <div class="pcard-product-card__actions">
            <button
              class="pcard-product-card__button pcard-product-card__button--primary"
              type="button"
              data-action="add-to-cart"
              data-product-id="${product.id}"
            >
              Kosárba
            </button>

            <button
              class="pcard-product-card__button pcard-product-card__button--secondary"
              type="button"
              data-action="details"
              data-product-id="${product.id}"
            >
              Részletek
            </button>
          </div>
        </div>
      </div>
    `;

    productListElement.appendChild(div.firstElementChild);
  });
}

loadproducts();

