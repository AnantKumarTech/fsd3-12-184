import Product from "./component/Product";
import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [product, setProducts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("https://dummyjson.com/products");
      setProducts(response.data.products);
    };

    fetchData();
  }, []);
  return (
   <>
   <Product product={product}/>
   </>

  )
}

export default App;