import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";

const DefaultLayout = () => {
  return (
    <div>
      <header>
        <Header />
        <Navigation/>
      </header>
      <main>
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer>

    </div>
  );
}
export default DefaultLayout;