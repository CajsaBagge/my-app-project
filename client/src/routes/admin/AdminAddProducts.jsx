import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../../context/ProductContext";

const AdminAddProducts = () => {
  const { fetchProducts } = useProducts(); // Hämtar funktionen från context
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

  // Hämta kategorier
  useEffect(() => {
    fetch("/api/categories")
      .then(resp => resp.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Error fetching categories:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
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
      const resp = await fetch("/api/products", {
        method: "POST",
        body: formDataToSend
      });

      if (resp.ok) {
        await fetchProducts(); // Uppdatera product-listan i context
        navigate("/admin/products"); // Navigera utan att refresha sidan
      } else {
        const errorData = await resp.json();
        console.error("Misslyckades med att lägga till produkt:", errorData);
      }
    } catch (error) {
      console.error("Fel vid submit:", error);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Ny produkt</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">

        <label>Namn:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ange namn"
          maxLength="25"
          required
          className="p-2 border"
        />

        <label>Beskrivning:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Ange beskrivning"
          className="p-2 border"
        />

        <label>Bild:</label>
        <input
          type="file"
          name="image_url"
          accept="image/*"
          onChange={handleImageChange}
          required
          className="p-2 border"
        />

        <label>Märke:</label>
        <input
          type="text"
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          className="p-2 border"
        />

        <label>Pris:</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Ange i SEK"
          required
          className="p-2 border"
        />

        <label>SKU:</label>
        <input
          type="text"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          placeholder="Ex. ABC123"
          pattern="[A-Za-z]{3}[0-9]{3}"
          title="Måste vara tre bokstäver följt av tre siffror, t.ex. AAA111"
          required
          className="p-2 border"
        />

        <label>Publiceringsdatum:</label>
        <input
          type="date"
          name="publish_date"
          value={formData.publish_date}
          onChange={handleChange}
          className="p-2 border"
        />

        <label>Kategori:</label>
        <select
          name="category_id"
          value={formData.category_id}
          onChange={handleChange}
          required
          className="p-2 border"
        >
          <option value="" disabled>Välj kategori</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-black text-white py-2 mt-4 rounded-md w-32"
        >
          Lägg till
        </button>
      </form>
    </div>
  );
};

export default AdminAddProducts;