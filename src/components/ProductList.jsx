import { useEffect, useState, useContext } from "react";
import CartContext from "../context/CartContext";
import ProductCard from "./ProductCard";

export default function ProductList(){
    const [products,setProducts] = useState([]);
    const {addToCart} = useContext(CartContext);

    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then((res)=>res.json())
        .then(setProducts);
    },[]);

    return(
        <div>
            {products.map((product)=>(
                <ProductCard key={product.id} product={product} onAdd={()=>addToCart(product)}/>
            ))}
        </div>
    );
}