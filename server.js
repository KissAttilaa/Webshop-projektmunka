const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { error } = require("node:console");
// const { url } = require("node:inspector");

const products = [
  {
    "id": 1,
    "name": "Oversized Puffer Jacket",
    "brand": "Nike",
    "category": "Kabát",
    "photo": "/nike1.png",
    "price_huf": 54990,
    "sizes": [
      36,
      38,
      40,
      42,
      44
    ],
    "color": "Fekete"
    

  },
  {
    "id": 2,
    "name": "Therma-FIT Winter Parka",
    "brand": "Nike",
    "category": "Kabát",
    "photo": "/nike2.png",
    "price_huf": 79990,
    "sizes": [
      36,
      38,
      40,
      42,
      44
    ],
    "color": "Olívazöld"

  },
  {
    "id": 3,
    "name": "Down Puffer Jacket",
    "brand": "Moncler",
    "category": "Kabát",
    "photo": "/moncler1.png",
    "price_huf": 389990,
    "sizes": [
      36,
      38,
      40,
      42,
      44
    ],
    "color": "Krém"

  },
  {
    "id": 4,
    "name": "Short Glossy Puffer",
    "brand": "Moncler",
    "category": "Kabát",
    "photo": "/moncler2.png",
    "price_huf": 329990,
    "sizes": [
      36,
      38,
      40,
      42
    ],
    "color": "Fekete"

  },
  {
    "id": 5,
    "name": "Expedition Parka",
    "brand": "Canada Goose",
    "category": "Kabát",
    "photo": "/canada1.png",
    "price_huf": 549990,
    "sizes": [
      36,
      38,
      40,
      42,
      44
    ],
    "color": "Fekete"

  },
  {
    "id": 6,
    "name": "Crofton Puffer Jacket",
    "brand": "Canada Goose",
    "category": "Kabát",
    "photo": "/canada2.png",
    "price_huf": 429990,
    "sizes": [
      36,
      38,
      40,
      42,
      44
    ],
    "color": "Bézs"
  },
  {
    "id": 7,
    "name": "Nuptse Style Down Jacket",
    "brand": "The North Face",
    "category": "Kabát",
    "photo": "/northface.png",
    "price_huf": 99990,
    "sizes": [
      36,
      38,
      40,
      42,
      44
    ],
    "color": "Fekete"
  },
  {
    "id": 8,
    "name": "Long Insulated Parka",
    "brand": "The North Face",
    "category": "Kabát",
    "photo": "/northface2.png",
    "price_huf": 129990,
    "sizes": [
      36,
      38,
      40,
      42,
      44
    ],
    "color": "Sötétzöld"
  },
  {
    "id": 9,
    "name": "Wool Blend Long Coat",
    "brand": "Hugo Boss",
    "category": "Kabát",
    "photo": "/hugo.png",
    "price_huf": 159990,
    "sizes": [
      36,
      38,
      40,
      42
    ],
    "color": "Szürke"
  },
  {
    "id": 10,
    "name": "Tommy Hilfiger Original",
    "brand": "Tommy Hilfiger",
    "category": "Kabát",
    "photo": "/tommy.png",
    "price_huf": 189990,
    "sizes": [
      36,
      38,
      40,
      42,
      44
    ],
    "color": "Camel"
  },
  
  
]



const server = http.createServer((request, response) => {
  // Egyszerű CORS-beállítás: a böngésző engedélyezi a szerver válaszait.
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  console.log(request.method, request.url)

  const staticFiles = {
    "/style.css": { file: "style.css", contentType: "text/css; charset=utf-8" },
    "/app.js": { file: "app.js", contentType: "text/javascript; charset=utf-8" },
    "/main.js": { file: "main.js", contentType: "text/javascript; charset=utf-8" },
    "/header.html": { file: "header.html", contentType: "text/html; charset=utf-8" },
    "/img/logo.png": { file: "/img/logo.png", contentType: "image/png; charset=utf-8" },
    "/footer.html": { file: "footer.html", contentType: "text/html; charset=utf-8" },
    "/kapcsolat.html": { file: "kapcsolat.html", contentType: "text/html; charset=utf-8" },
    "/termekek.html": { file: "termekek.html", contentType: "text/html; charset=utf-8" },
    "/logo.png": { file: "img/logo.png", contentType: "image/png; charset=utf-8" },
    "/index.html": { file: "index.html", contentType: "text/html; charset=utf-8" },
    "/nike1.png": { file: "/img/nike1.png", contentType: "image/png; charset=utf-8" },
    "/nike2.png": { file: "/img/nike2.png", contentType: "image/png; charset=utf-8" },
    "/moncler1.png": { file: "/img/moncler1.png", contentType: "image/png; charset=utf-8" },
    "/moncler2.png": { file: "/img/moncler2.png", contentType: "image/png; charset=utf-8" },
    "/canada1.png": { file: "/img/canada1.png", contentType: "image/png; charset=utf-8" },
    "/canada2.png": { file: "/img/canada2.png", contentType: "image/png; charset=utf-8" },
    "/northface.png": { file: "/img/northface.png", contentType: "image/png; charset=utf-8" },
    "/hugo.png": { file: "/img/hugo.png", contentType: "image/png; charset=utf-8" },
    "/tommy.png": { file: "/img/tommy.png", contentType: "image/png; charset=utf-8" },
    "/northface2.png": { file: "/img/northface2.png", contentType: "image/png; charset=utf-8" },


  }

  const staticFile = staticFiles[request.url];


  if (request.method === "GET" && staticFile) {
    fs.readFile(path.join(__dirname, staticFile.file), (error, content) => {
      if (error) {
        response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("A felület fájljai most nem érhetők el.");
        return;
      }

      response.writeHead(200, { "Content-Type": staticFile.contentType });
      response.end(content);
    });
    return;
  }

  const url = new URL(request.url, "http://localhost:3000");

  if (request.method === "GET" && request.url === "/api/products") {

    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(products));
    return;

  }


  if (request.method === "GET" && url.pathname === "/") {
    fs.readFile(path.join(__dirname, "index.html"), (error, content) => {
      if (error) {
        response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("A felület fájljai most nem érhetők el.");
        return;
      }

      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(content);
    });
    return;
  }

  response.writeHead(404, "Content-Type: charset=utf-8");
  response.end("Nincs ilyen útvonal.");
});

server.listen(3000, "127.0.0.1", () => {
  console.log("A szerver fut: http://127.0.0.1:3000");
});