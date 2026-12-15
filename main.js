
fetch("/header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("js-navbar").innerHTML = data;
    })
    .catch(error => console.error("Hiba a menü betöltődésekor!", error));

fetch("/footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("js-footer").innerHTML = data;
    })
    .catch(error => console.error("Hiba a footer betöltődésekor!", error));

const productListElement = document.querySelector("#products-list");
const statusElement = document.querySelector("#status-message");
const sortElement = document.querySelector("#sort-select");
const searchBar = document.querySelector("#search-input");
const planListElement = document.querySelector("#plan-list");
const selectorElement = document.querySelector("#category-select");
const clearPlan = document.querySelector("#clear-plan");

let products = [];
let plan = [];

async function loadproducts() {

    try {

        const response = await fetch("/api/products");
        products = await response.json();

        console.log(products);

        if (products.length == 0) {
            statusElement.innerHTML = ("✖ Nincs megjeleníthető adat! ✖");
        }
        else {
            statusElement.innerHTML = ("✔ Adatok betöltése sikeres! ✔");
        }

        fillCategories(getCategories());
        orderCards();
        renderCards();

    } catch (error) {

        statusElement.innerHTML = ("Hiba az adatok betöltése során...");
        console.log(error);

    }

}

function renderCards(categorie = selectorElement.value, searchFilter = searchBar.value) {

    productListElement.innerHTML = '';

    products.forEach(i => {

        if (categorie != 'all' && i.category != categorie) {
            return;
        }

        if (
            searchFilter &&
            !(`${i.name} ${i.brand} ${i.category}`)
                .toLowerCase()
                .includes(searchFilter.toLowerCase())
        ) {
            return;
        }

        const div = document.createElement("div");

        div.innerHTML = `
        <div class="product-card">

            <img src="${i.photo}" alt="${i.name}">

            <div class="product-card__body">

                <h3>${i.brand}</h3>

                <h5>${i.name}</h5>

                <p>Kategória: ${i.category}</p>

                <p>Ár: ${i.price_huf} Ft</p>

                <p>Méretek: ${i.sizes}</p>

                <p>Színek: ${i.color}</p>

                <button class="btn btn-primary" onclick='AddToPlan(${i.id})'>
                    <i class="bi bi-bag-plus"></i> Kosár
                </button>

            </div>

        </div>
        `;

        productListElement.append(div);

    });

}

function orderCards(sort = sortElement.value) {

    if (sort == 'name-asc') {

        products.sort((a, b) => {

            if (a.name < b.name) {
                return -1;
            }

            if (a.name > b.name) {
                return 1;
            }

            if (b.name === a.name) {
                return 0;
            }

        });

    }

    if (sort == 'price-asc') {

        products.sort((a, b) => a.price_huf - b.price_huf);

    }

    if (sort == 'price-desc') {

        products.sort((a, b) => b.price_huf - a.price_huf);

    }

}

selectorElement.addEventListener("change", () => {

    renderCards();

});
sortElement.addEventListener("change", () => {

    orderCards(sortElement.value);
    renderCards();

});

searchBar.addEventListener("input", () => {

    renderCards();

});

function AddToPlan(productId) {

    console.log(productId);

    const exisit = plan.find(a => a.id == productId);

    const product = products.find(a => a.id == productId);

    if (!product) {
        return;
    }

    if (exisit) {

        exisit.quantity += 1;

    }
    else {

        const productToCart = { id: productId, quantity: 1 };

        plan = [...plan, productToCart];

    }

    renderCart();

}
function renderCart(categorie = 'all') {

    planListElement.innerHTML = '';

    let elementToRender = [];


    plan.forEach(element => {

        const product = products.find(a => a.id == element.id);

        elementToRender = [...elementToRender, product];

    });
    plan.forEach(i => {

        const product = products.find(a => a.id == i.id);

        if (!product) {
            return;
        }

        const div = document.createElement("div");

        div.innerHTML = `
        <div class="plan-list">

            <p>
                <strong>${product.brand} ${product.name}</strong>
                - ${i.quantity} db
            </p>

            <button class="btn btn-primary" onclick='changeQuantity(${i.id},-1)'>
                -
            </button>

            <button class="btn btn-primary" onclick='changeQuantity(${i.id},1)'>
                +
            </button>

        </div>
        `;

        planListElement.append(div);

    });

}
function changeQuantity(id, add) {

    const product = products.find(a => a.id == id);

    const element = plan.find(a => a.id == id);

    if (!element || !product) {
        return;
    }

    if (
        add > 0 &&
        product.stock != null &&
        product.stock < element.quantity + add
    ) {
        return;
    }

    element.quantity += add;

    if (element.quantity == 0) {

        plan = plan.filter(a => a.id != id);

    }

    renderCart();
}
function clearCart() {

    plan = [];
}
clearPlan.addEventListener("click", () => {

    clearCart();

    renderCart();

});
function fillCategories(kategoria) {

    kategoria.forEach(i => {

        const option = document.createElement("option");

        option.value = i;
        option.text = i;

        selectorElement.append(option);

    });

}
function getSelectedCategory() {

    var value = selectorElement.value;

    var text = selectorElement.options[selectorElement.selectedIndex].text;

    return value;

}
function getSelectedSort() {

    var value = sortElement.value;

    var text = sortElement.options[sortElement.selectedIndex].text;

    return value;

}
function getCategories() {

    let categories = [];

    products.forEach(i => {

        if (categories.find((item) => item == i.category) === undefined) {

            categories.push(i.category);

        }

    });

    return categories;

}


loadproducts();
