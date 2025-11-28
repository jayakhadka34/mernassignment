import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { ProductContext } from "../context/ProductContext";

const Home = () => {
  const navigate = useNavigate();
  const { products, loading, search } = useContext(ProductContext);

  const categories = ["All", "Clothes", "Jewellery", "Technologies"];
  const [category, setCategory] = useState("All");
  const [limit, setLimit] = useState(8);

  
  const filtered = products.filter((p) => {
 
    let categoryMatch = true;
    if (category === "Clothes") categoryMatch = p.category.toLowerCase().includes("clothing");
    else if (category === "Jewellery") categoryMatch = p.category.toLowerCase().includes("jewel");
    else if (category === "Technologies") categoryMatch = p.category.toLowerCase().includes("electronics");

 
    const searchMatch = p.title.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });


  const visibleProducts = filtered.slice(0, limit);


  useEffect(() => {
    setLimit(8);
  }, [category, search]);

  
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 50) {
        setLimit((prev) => {
          if (prev < filtered.length) return prev + 10;
          return prev;
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [filtered.length]);

  const handleClick = () => {
    navigate("/cart");
  };

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white min-h-screen p-4">
      <Navbar />

    
      <div className="flex gap-3 flex-wrap my-4 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-full border ${
              category === cat
                ? "bg-blue-500 text-white"
                : "bg-gray-100 dark:bg-gray-700 dark:text-white"
            }`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <h1 className="text-3xl font-bold mb-5 text-center">Our Products</h1>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {visibleProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white dark:bg-gray-800 dark:text-white p-4 rounded shadow"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 w-full object-contain mb-2"
            />
            <h2 className="font-semibold">{product.title}</h2>
            <p>Rs {product.price}</p>

            <div className="flex justify-center mt-4">
              <button
                className="bg-blue-500 p-3 text-white rounded shadow hover:bg-blue-600 transition"
                onClick={handleClick}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>

     
      {loading && <p className="text-center mt-4">Loading...</p>}
      {!loading && visibleProducts.length >= filtered.length && filtered.length > 0 && (
        <p className="text-center mt-4 text-gray-500">No more products</p>
      )}
      {!loading && filtered.length === 0 && (
        <p className="text-center mt-4 text-gray-500">No products found</p>
      )}
    </div>
  );
};

export default Home;
