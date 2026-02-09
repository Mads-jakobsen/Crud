// import express og cors med require

const express = require("express");
const cors = require("cors");

// opretter ny express app og gemmer den som app

const app = express();

// tilføjer cors og json middlewere parser så den kan læse det til appen

app.use(cors());
app.use(express.json());

// opretter products der er tom

let products = [];

// laver fetch af produkter fra dummyjson data bliver lavet til json bruger slice mapper og viser keys  

const fetchProducts = async () => {
  try {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    products = data.products.slice(20, 30).map(p => ({
      id: p.id,
      title: p.title,
      price: p.price,
      brand: p.brand,
      category: p.category,
      image: p.thumbnail 
    }));
    console.log("Products loaded from Dummyjson");
  } catch (err) {
    console.error("Error fetching products:", err);
  }
};

// console.log og error viser besked

fetchProducts();

// Read alle produkter

// get route, endpoint req, res => håndtere request og res.json sender products tilbage som json 

app.get("/products", (req, res) => {
  res.json(products);
});

 
// Create tilføj produkt app.post endpoint req res håndtere request

// product.lenght ser antallet af produkter math.max finder højeste id mapper en liste med ider eller 0 

// hvis der ikke er nogen id :maxid laver et nyt kopirer keys med det nye

//  productpush lægger det nye produkt i arrayet og der kommer en besked med nyt produkt oprettet

app.post("/products", (req, res) => {
  const maxId = products.length ? Math.max(...products.map(p => p.id)) : 0;
  const newProduct = {
    id: maxId + 1,
    ...req.body
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});


// update app.put endpoint req res håndtere request

// finder product id der blev sendt fra siden

//  number til tal req.params.id at det står i string

//  ellers felj besked med produkt ikke findes

//  object.assign kopire keys til nyt produkt og opdatere res.json sender json data tilbage 

app.put("/products/:id", (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  Object.assign(product, req.body);
  res.json(product);
});

// Delete slet et produkt

// request fra siden respons svar tilbage 

// finder indexet med det id number det står som tal req.params.id findindedx retunere som i string

// hvis den ikke kommer der fejl svar splice fjerner det og der kommer besked med at det er deletet

app.delete("/products/:id", (req, res) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Product not found" });
  products.splice(index, 1);
  res.json({ message: "Product deleted" });
});

// starter server på port 3000

app.listen(3000, () => console.log("Server running on http://localhost:3000"));