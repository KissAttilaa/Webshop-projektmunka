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
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${i.photo}" alt="${i.name}">
            <div class="product-card__body">
                <h3>${i.brand}</h3>
                <h5>${i.name}</h5>
                <p>Kategória: ${i.category}</p>
                <p>Ár: ${i.price_huf} Ft</p>
                <p>Méretek: ${i.sizes}</p>
                <p>Színek: ${i.color}</p>
                <button class="btn btn-primary" onclick="AddToCart(${i.id})">
                    <i class="bi bi-bag-plus"></i> Kosár
                </button>
            </div>
        `;
        productListElement.append(card);
    });
}

function orderCards(sort = 'name-asc') {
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

<<<<<<< HEAD
//<div class="card">
//<div class="image"><span class="text">This is a chair.</span></div>
//  <span class="title">Cool Chair</span>
//  <span class="price">$100</span>
// </div>

//     <div class"features">
    //     <div class="products-list card">
    //     <div class="products-card">
    //         <h1 class="fw-bold">${i.brand}</h1>
    //         <div class="card-body">
    //         <img src=${i.photo} class=""></img>
    //             <h5 class="card-title ">${i.name}</h5>
    //             <p class="card-text">Kategória: ${i.category}</p>
    //              <p class="card-unit">Ár: ${i.price_huf}</p>
    //             <p class="card-sb">Méretek: ${i.sizes}</p>
    //             <p class="card-sb">Színek: ${i.color} </p>
    //             <button class="btn btn-primary" onClick='AddToCart(${i.id})'>
    //                 <i class="bi bi-bag-plus"></i> Kosár
    //             </button>
    //         </div>
    //     </div>
    //     </div>
    // </div>
=======
    if (sort == 'price-asc') {
        products.sort((a, b) => a.price_huf - b.price_huf);
    }

    if (sort == 'price-desc') {
        products.sort((a, b) => b.price_huf - a.price_huf);
    }
    
}




loadproducts();
>>>>>>> 116f391067d5580b756f309f37035da9b7f90158
