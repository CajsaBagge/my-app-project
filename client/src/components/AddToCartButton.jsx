import { useCart } from "../context/CartContext";

const AddToCartButton = ({product}) => {

  const {addToCart} = useCart();

const handleAddToCart = () => {
  addToCart(product);
};


return (

  <>

  <button onClick={handleAddToCart} className="rounded-md border border-black">
  Lägg till i varukorg
</button>
  
  </>
);


} 
export default AddToCartButton;