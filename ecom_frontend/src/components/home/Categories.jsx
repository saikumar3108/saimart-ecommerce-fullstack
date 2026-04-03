import { useNavigate } from "react-router-dom";

function Categories() {
  const navigate = useNavigate();

  const categories = [
    "Electronics",
    "Fashion",
    "Mobiles",
    "Shoes",
    "Books",
    "Sports"
  ];

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Categories</h2>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 xl:grid-cols-6">
        {categories.map((cat) => (
          <div
            key={cat}
            className="bg-gray-200 p-6 text-center rounded cursor-pointer hover:bg-gray-300"
            onClick={() => navigate(`/category?name=${cat}`)}
          >
            {cat}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
