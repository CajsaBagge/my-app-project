import { useCart } from "../context/CartContext";

const AddToCartButton = ({product}) => {

  const {addToCart} = useCart();

const handleAddToCart = () => {
  addToCart(product);
};


return (

  <>

  <button onClick={handleAddToCart}    type="button" 
  className="text-purple-500 border border-purple-500 
         hover:bg-purple-500 hover:text-white 
         focus:ring-4 focus:outline-none focus:ring-purple-300 
         font-medium rounded-lg text-sm px-6 py-3 text-center 
         transition duration-200">
  Lägg till i varukorg
</button>
  
  </>
);


} 
export default AddToCartButton;