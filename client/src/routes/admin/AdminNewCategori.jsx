import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCategories } from "../../context/CategoryContext";

const AdminNewCategory = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();
  const { addCategory } = useCategories(); // Hämta funktionen från context

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) return alert("Fyll i ett namn för kategorin.");

    const formData = new FormData();
    formData.append("name", name);
    if (image) formData.append("image", image);

    try {
      await addCategory(formData); // Lägg till kategori via context
      navigate("/admin/categories"); // Navigera utan att ladda om sidan
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Ny kategori</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block mb-1">Kategori namn</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={25}
            required
            className="border p-2 w-full rounded"
          />
        </div>
        <div>
          <label className="block mb-1">Bild (valfritt)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="border p-2 w-full rounded"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded"
        >
          Lägg till kategori
        </button>
      </form>
    </div>
  );
};

export default AdminNewCategory;
