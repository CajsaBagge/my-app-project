import { Outlet} from "react-router-dom";
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import Accordion from "../components/Accordion";
import Icons from "../components/Icons";


const DefaultLayout = () => {

    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="">
      <header>
        <Header setMenuOpen={setMenuOpen} />
        <Navigation menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mt-10">
        <Icons />
        <Accordion />
        <Footer />
      </footer>
    </div>
  );
}
export default DefaultLayout;