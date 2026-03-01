import { createContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState(()=>{
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : []
    });

    useEffect(()=>{
        localStorage.setItem("cart",JSON.stringify(cart));
    },[cart]);

    const addtoCart = (product) =>{
        const existing = cart.find((p)=>p.id === product.id);
        if (existing){
            setCart(
                cart.map((p)=>
                p.id === product.id ? {...p, quantity: p.quantity + 1}: p)
            );
        }
        else{
            setCart([...cart,{...product,quantity:1}]);
        }
    };

    const removeFromCart = (id) =>{
        setCart(cart.filter((p)=> p.id !== id));
    };

    const total = cart.reduce((sum,p)=> sum+ p.price * p.quantity, 0);
    const cartCount = cart.reduce((sum,p) => sum + p.quantity, 0);

    return(
        <CartContext.Provider value = {{cart, addtoCart, removeFromCart, total, cartCount}}>
            {children}
        </CartContext.Provider> 
    )
}

export default CartContext;
