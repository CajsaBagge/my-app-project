import { Outlet } from "react-router-dom";
const AdminLayout = () => {
  return (
     <div>
      <header>

        <h1 className="bg-pink-400">
          Hejsan  
        </h1>
       
      </header>
      <main>
        <Outlet />
      </main>

      <footer>
       
      </footer>

    </div>
  );
}
export default AdminLayout;





