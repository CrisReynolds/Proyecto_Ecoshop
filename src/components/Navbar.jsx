import { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CartContext from "../context/CartContext";

const Navbar = ()=>{
    const {cartCount} = useContext(CartContext);

    const [darkMode,setDarkMode] = useState(()=>{
        const saved = localStorage.getItem("theme");
        return saved === "dark";
    });

    useEffect(()=>{
        if (darkMode){
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme","dark");
        }
        else{
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme","light");
        }
    },[darkMode]);

    return(
        <nav className="bg-green-700 dark:bg-gray-800 text-white p-4 flex justify-between items-center">
            <div className="flex gap-4 items-center">
                <Link to="/" className="font-bold text-xl">
                EcoShop
                </Link>
                <Link to="/">Inicio</Link>
                <Link to="/products">Productos</Link>
                <Link to="/cart" className="relative">
                    Carrito
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -rigth-3 bg-red-600 rounded-full w-5 h-5 text-center text-xs ">
                            {cartCount}
                        </span>
                    )}
                </Link>
            </div>
            <button
                onClick={()=>setDarkMode(!darkMode)}
                className="bg-white dark:bg-gray-700 text-green-700 dark:text-white px-3 py-1 rounded"
            >
                {darkMode ? "Claro":"Oscuro"}
            </button>

        </nav>
    )
};

export default Navbar;