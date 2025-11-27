import React, { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { LiaProductHunt } from "react-icons/lia";
import { RxCross1 } from "react-icons/rx";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navLinks = ["Home", "Products"];

  return (
    <nav className="sticky top-0 w-full bg-blue-500 p-2 mb-8">
      <div className="flex items-center justify-between px-3">
        <div className="flex items-center">
          <LiaProductHunt className="h-8 w-8  flex" />
        </div>

        <ul className=" hidden md:flex gap-8 text-white font-medium">
          {navLinks.map((link, index) => (
            <li
              key={index}
              className="hover:text-white-200 cursor-pointer transition"
            >
              {link}
            </li>
          ))}
        </ul>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <RxCross1 size={26} /> : <CiMenuBurger size={26} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-blue-500 text-white">
          {navLinks.map((link, index) => (
            <p key={index} className="cursor-pointer">
              {link}
            </p>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
