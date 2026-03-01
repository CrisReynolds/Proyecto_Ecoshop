const ProductCard = ({product, onAdd}) =>{
    return(
        <div className="bg-white dark:bg-gray-600 text-gray-900 dark:text-white rounded-xl shadow-lg p-4 flex flex-col items-center hover:scale-105 transition">
            <img src={product.image} alt={product.title} className="w-32 h-32 object-contain mb-4" />
            <h3 className="font-bold text-center mb-2">{product.title}</h3>
            <p className="text-green-600 dark:text-green-400 font-semibold mb-2">${product.price}</p>
            <button
                onClick={onAdd}
                className="bg-green-700 dark:bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-800 dark:hover:bg-green-500"
            >
            Agregar al carrito
                </button>
        </div>
    )
}

export default ProductCard;