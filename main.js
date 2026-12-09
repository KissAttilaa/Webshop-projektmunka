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

function renderCards(categorie = 'all', searchFilter = "none") {
    productListElement.innerHTML = '';
    products.forEach(i => {
        const div = document.createElement("div");
        div.innerHTML = `
        <div class="recipe-list card">
        <div class="recipe-card">
            <h1 class="fw-bold">${i.brand}</h1>
            <div class="card-body">
                <h5 class="card-title ">${i.name}</h5>
                <p class="card-text">Kategória: ${i.category}</p>
                 <p class="card-unit">Ár: ${i.price_huf}</p>
                <p class="card-sb">Méretek: ${i.sizes}</p>
                <p class="card-sb">Színek:${i.color} </p>
                <button class="btn btn-primary" onClick='AddToCart(${i.id})'>
                    <i class="bi bi-bag-plus"></i> Kosár
                </button>
            </div>
        </div>
        `
        productListElement.append(div);
    })
}

loadproducts();

//<div class="card">
//<div class="image"><span class="text">This is a chair.</span></div>
//  <span class="title">Cool Chair</span>
//  <span class="price">$100</span>
// </div>
