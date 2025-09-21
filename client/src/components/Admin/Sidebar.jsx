import { Link } from "react-router-dom";
import { FaBars, FaBoxOpen , FaFolderOpen , FaEnvelope, FaBookmark, FaFolder, FaChartBar } from "react-icons/fa";

const Sidebar = ({ isOpen, toggle }) => (
  <aside className={`transition-all duration-300 flex-shrink-0 h-full ${isOpen ? "w-64" : "w-16"} bg-purple-100`}>
    <div className="flex flex-col h-full">
      <button onClick={toggle} className="text-purple-800 text-2xl p-4 focus:outline-none">
        <FaBars />
      </button>

      <div className="flex-1 mt-4 space-y-1">
        <Link to="/admin/products" className="flex items-center gap-4 px-4 py-3 hover:bg-purple-300 transition-colors text-purple-900 rounded">
          <FaBoxOpen /> {isOpen && <span>Produkter</span>}
        </Link>
        
        <Link to="/admin/categories" className="flex items-center gap-4 px-4 py-3 hover:bg-purple-300 transition-colors text-purple-900 rounded">
          <FaFolderOpen/> {isOpen && <span>Kategorier</span>}
        </Link>
        
        <Link to="#" className="flex items-center gap-4 px-4 py-3 hover:bg-purple-300 transition-colors text-purple-900 rounded">
          <FaEnvelope /> {isOpen && <span>Messages</span>}
        </Link>
        <Link to="#" className="flex items-center gap-4 px-4 py-3 hover:bg-purple-300 transition-colors text-purple-900 rounded">
          <FaBookmark /> {isOpen && <span>Bookmarks</span>}
        </Link>
        <Link to="#" className="flex items-center gap-4 px-4 py-3 hover:bg-purple-300 transition-colors text-purple-900 rounded">
          <FaFolder /> {isOpen && <span>Files</span>}
        </Link>
        <Link to="#" className="flex items-center gap-4 px-4 py-3 hover:bg-purple-300 transition-colors text-purple-900 rounded">
          <FaChartBar /> {isOpen && <span>Stats</span>}
        </Link>
      </div>
    </div>
  </aside>
);

export default Sidebar;




