import { useState } from "react";

const calculateTax = (price, tax) => {
  return price + price * (tax / 100);
};

const Products = (props) => {
  const deleteProduct = (products, productName) => {
    const updatedProducts = { ...products };
    delete updatedProducts[productName];
    setProducts(updatedProducts);
  };
  const addProduct = (productName, productPrice) => {
    const updatedProducts = { ...products, [productName]: productPrice };
    setProducts(updatedProducts);
  };
  const [tax, setTax] = useState(20);
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);

  const [products, setProducts] = useState({
    "Iphone 13": 2000,
    "Iphone 14": 3000,
    "Iphone 15": 4000,
    "Iphone 16": 5000,
  });
  return (
    <>
      <h1>Products</h1>
      <ul>
        {Object.entries(products).map(([name, price]) => (
          <li key={name}>
            <h2>{name}</h2>
            <p>Price: ${price}</p>
            <p>Price with Tax: ${calculateTax(price, tax)}</p>
            <button onClick={() => deleteProduct(products, name)}>Delete {name}</button>
          </li>
        ))}
      </ul>
      <input type="number" value={tax} onChange={(e) => setTax(parseFloat(e.target.value))} />
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="number" value={price} onChange={(e) => setPrice(parseFloat(e.target.value))} />
      <button onClick={() => addProduct(name, price)}>Add Product</button>
    </>
  );
};

export default Products;
