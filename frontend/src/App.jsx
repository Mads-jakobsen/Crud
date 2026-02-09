import React, { useState, useEffect } from "react";
import styles from "./App.module.css";

export default function App() {

// state, setproducts opdatere og react hook med tom array []

  const [products, setProducts] = useState([]);

  // state cornfirmdeleteid setcornfirmdeleteid opdatere med den man vil slette usestate starter med 0

  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // state og usestate "" tom ingen fejl fra start 
  
  const [error, setError] = useState("");

  // state og react hook laver værdier der er tomme til at starte med

  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    brand: "",
    category: "",
    image: ""
  });

// state med id og usestate  sat til nul

  const [editingId, setEditingId] = useState(null);

// laver en async funktion kaldet loadproducts der venter på data fra backend

// fetch henter, den venter på det bliver lavet til json data setproducts opdatere med data og catch viser fejl 

  const loadProducts = async () => {
    try {
      const res = await fetch("http://localhost:3000/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

// laver async funktion hvis ikke title eller price er udfyldt stopper funktion så den ikke sender et ikke færdigt produkt



  const saveProduct = async () => {
   
      if (!newProduct.title || !newProduct.price) {
    setError("Title and Price needed!");
    return;
  }

  setError(""); // ryd tidligere fejl


// editingid hvis der er et id redigere man et produkt der er der i forvejen json stringify laver newprodukt til json data edit 0

    try {
      if (editingId) {
        await fetch(`http://localhost:3000/products/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newProduct)
        });
        setEditingId(null);

        // hvis den ikke er i edit sender den post requst og opretter nyt produkt 

      } else {
        await fetch("http://localhost:3000/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newProduct)
        });
      }

      //  nulstiller felter så man kan indtaste nyt produkt

      setNewProduct({ title: "", price: "", brand: "", category: "", image: "" });

      // kalder loadproducts for at vise de produkter der er opdatret

      loadProducts();
    } 
    // viser fejl

    catch (err) {
      console.error(err);
    }
  };

  // laver en async funktion deleteproduct der venter svar fra backend som tager et id som parameter det der slettes

  //  sender delete request til backend med det valgte id loadproducts bliver kaldt og viser listen der er opdateret 

  const deleteProduct = async (id) => {

    try {
      await fetch(`http://localhost:3000/products/${id}`, { method: "DELETE" });
      loadProducts();
    } catch (err) {
      console.error(err);
    }
  };

// edit funktion der tager et produkt som parameter det man vil redigere 

// seteditingid sætter id til det produkt setnewproduct opdatere med produkt data

  const editProduct = (product) => {
    setEditingId(product.id);
    setNewProduct({
      title: product.title,
      price: product.price,
      brand: product.brand,
      category: product.category,
      image: product.image || ""
    });
  };

// product.image || "" viser et billede eller tom "" 

// useeffect kalder loadproducts funktion en gang når siden indlæses

  useEffect(() => {
    loadProducts();
  }, []);

  // h2 bruger ternary operator til at vise hvor man står

  // newproduct.title der værdien kommer fra og opdatres onchange e køre en funktion når man skriver, e.target.value er det nye
  
  // newproduct bruger spread oprator der laver kopi af felterne og opdatere det felt man skriver i 

  return (
    <div className={styles.container}>
    <div className={styles.appContainer}>



 <div className={styles.form}>
        <h2>{editingId ? "Edit product" : "Add new product"}</h2>
        <input
          type="text"
          placeholder="Title"
          value={newProduct.title}
          onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Brand"
          value={newProduct.brand}
          onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
        />
        <input
          type="text"
          placeholder="Category"
          value={newProduct.category}
          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image url"
          value={newProduct.image}
          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
        />

         {/* når man klikker køre saveprodukt funktion og edit er ternary operator og viser hvor den står */}
         
        

        <button onClick={saveProduct}>{editingId ? "Opdate" : "Save"}</button>
        
         <div> {error && <span className={styles.error}>{error}</span>}</div>

      </div>

   {/* mapper products og viser keys med product, knapper til edit og delete funktioner */}
     

      <ul className={styles.ul}>
        {products.map((product) => (
          <li key={product.id} className={styles.item}>
            {product.image && <img src={product.image} alt={product.title}/>}
            <div className={styles.info}>
              <strong>{product.title}</strong>
              <p>{product.price} {product.brand}</p>
              <p>{product.category}</p>
            </div>
            <div className={styles.btn}>
              <button onClick={() => editProduct(product)}>Edit</button>
              <button onClick={() => setConfirmDeleteId(product.id)}>Delete</button>


{/* hvis confirmdeletedid er lig med samme id bliver det vist
 delete knap deleteproduct funktion bliver kaldt fjerner produkt setconfirmdeltedid sat til nul og boksen forsvinder*/}

{confirmDeleteId === product.id && (
  <div className={styles.confirm}>
    <div>
    <span>delete"{product.title}"?</span></div>
    <button onClick={() => {
      deleteProduct(product.id);
      setConfirmDeleteId(null);
    }}>yes</button>
    <button onClick={() => setConfirmDeleteId(null)}>No</button>
  </div>
)}


            </div>
          </li>
        ))}
      </ul>
    </div>

    </div>
  );
}