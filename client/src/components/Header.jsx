import { Link } from "react-router-dom";
import Headerpic from "/assets/images/hjalmar&evert.png"
import { FaHeart } from "react-icons/fa";
import { FaShoppingBasket } from "react-icons/fa";
import { GiCash } from "react-icons/gi";


const Header = () => {
  return (
    <>
      <header className="">

        <Link to="/">
          <img src={Headerpic}
            alt="Headern"
            className="max-h-40" />
        </Link>

        <div>

          <div>
            <input type="text" className="rounded-xl" />

          </div>
          <div>
            <FaHeart className="text-3xl"/>
            <FaShoppingBasket className="text-3xl" />
            <GiCash className="text-3xl" />


          </div>

        </div>

      </header>
    </>
  );
}
export default Header;