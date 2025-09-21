import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../../context/ProductContext";

const AdminAddProducts = () => {
  const { fetchProducts } = useProducts();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image_url: "",
    brand: "",
    sku: "",
    price: "",
    publish_date: "",
    category_id: ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/categories")
      .then(resp => resp.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Error fetching categories:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    if (imageFile) formDataToSend.append("image", imageFile);
    for (let key in formData) {
      formDataToSend.append(key, formData[key]);
    }
    try {
      const resp = await fetch("/api/products", { method: "POST", body: formDataToSend });
      if (resp.ok) {
        await fetchProducts();
        navigate("/admin/products");
      } else {
        const errorData = await resp.json();
        console.error("Misslyckades med att lägga till produkt:", errorData);
      }
    } catch (error) {
      console.error("Fel vid submit:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-md space-y-6"
      >
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">Ny produkt</h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Namn"
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
            maxLength={25}
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Beskrivning"
            rows={4}
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
          />

          <input
            type="file"
            name="image_url"
            accept="image/*"
            onChange={handleImageChange}
            className="p-2 border rounded-md"
            required
          />

          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Märke"
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Pris i SEK"
            required
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="text"
            name="sku"
            value={formData.sku}
            onChange={handleChange}
            placeholder="SKU (ex. ABC123)"
            pattern="[A-Za-z]{3}[0-9]{3}"
            title="Tre bokstäver följt av tre siffror, ex. AAA111"
            required
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="date"
            name="publish_date"
            value={formData.publish_date}
            onChange={handleChange}
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <select
            name="category_id"
            value={formData.category_id}
            onChange={handleChange}
            required
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option value="" disabled>Välj kategori</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Submit-knapp */}
        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg shadow-md w-full font-semibold transition"
        >
          Lägg till
        </button>
      </form>
    </div>
  );
};

export default AdminAddProducts;




