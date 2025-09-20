import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCategories } from "../../context/CategoryContext";

const AdminNewCategory = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();
  const { addCategory } = useCategories();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) return alert("Fyll i ett namn för kategorin.");

    const formData = new FormData();
    formData.append("name", name);
    if (image) formData.append("image", image);

    try {
      await addCategory(formData);
      navigate("/admin/categories");
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-md space-y-6"
      >
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Ny kategori
        </h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Kategori namn"
            maxLength={25}
            required
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="p-2 border rounded-md"
          />
        </div>

        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg shadow-md w-full font-semibold transition"
        >
          Lägg till kategori
        </button>
      </form>
    </div>
  );
};

export default AdminNewCategory;
