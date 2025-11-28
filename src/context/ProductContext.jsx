import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);
if (loading) {
  return <h2 className='text-center mt-10'>Loading...</h2>
}
  return (
    <ProductContext.Provider value={{ products, search, setSearch, loading }}>
      {children}
    </ProductContext.Provider>
  );
};
