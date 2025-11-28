import React, { useContext } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { LiaProductHunt } from "react-icons/lia";
import { ProductContext } from "../context/ProductContext";
import ThemeToggle from "../components/ThemeToggle";

const Navbar = () => {
const {search, setSearch}= useContext(ProductContext)
  


  return (
  <nav className="sticky top-0 w-full bg-blue-500 dark:bg-gray-800 p-2 mb-8">

      <div className="flex items-center justify-between px-3">
        <div className="flex items-center">
          <LiaProductHunt className="h-8 w-8  flex" />
        </div>
      <div className="relative w-full md:w-60">
  <input
    type="text"
    placeholder="Search products..."
   className="bg-white text-black dark:bg-gray-600 dark:text-white "
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <button
    className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-500 text-white px-3 py-1 rounded"
  >
    Search
  </button>
 
  
</div>
 <div>
    <ThemeToggle/>
    </div>
<IoCartOutline className="h-8 w-8"/>
       

      </div>

      
        
      
    </nav>
  );
};

export default Navbar;
