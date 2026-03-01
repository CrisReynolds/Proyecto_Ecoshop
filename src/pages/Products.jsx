import { useEffect, useState, useContext } from "react";
import axios from "axios";
import CartContext from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const Products = ()=>{
    const [products, setProducts] = useState([]);
    const {addtoCart} = useContext(CartContext);

    useEffect(()=>{
        axios
        .get("https://fakestoreapi.com/products")
        .then((res)=>setProducts(res.data))
        .catch((err)=>console.error(err));
    },[]);

    return(
        <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
            <h2 className="text-3xl font-bold text-green-700 dark:text-green-400 mb-6">Productos</h2>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {products.map((p)=>(
                    <ProductCard key={p.id} product={p} onAdd={()=>addtoCart(p)}/>
                ))}
            </div>
        </div>
    );
};

export default Products;