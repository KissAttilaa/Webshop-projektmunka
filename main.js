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



