import { useContext } from "react";
import CartContext from "../context/CartContext";
const Cart = ()=>{
    const {cart, removeFromCart, total} = useContext(CartContext);

    return(
        <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-white">
            <h2 className="text-2xl font-bold mb-4">Carrito de compras</h2>
            {cart.length === 0 ? (
                <p> Tu carrito esta vacio</p>
            ) : (
                <ul className="space-y-4">
                    {cart.map((item)=>(
                        <li
                            key={item.id}
                            className="flex justify-between items-center border-b pb-2"
                        >
                            <span>
                                {item.title} x {item.quantity}
                            </span>
                            <div className="flex items-center gap-2">
                                <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                <button onClick={()=> removeFromCart(item.id)}>
                                    Eliminar
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <h3 className="text-xl font-bold mt-4">Total:$ {total.toFixed(2)}</h3>
        </div>
    );
};

export default Cart;