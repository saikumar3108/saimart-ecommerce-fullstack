import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/common/ProductCard";
import API from "../services/api";

function CategoryPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get("name");
  const search = queryParams.get("search");

  useEffect(() => {
    fetchProducts();
  }, [category, search]);

  useEffect(() => {
    setSelectedBrand("All");
    setAvailability("All");
    setSortBy("default");
  }, [category, search]);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setError("");
      const res = await API.get("/products");
      let data = res.data;

      if (category) {
        data = data.filter(
          (p) => p.category?.toLowerCase() === category.toLowerCase()
        );
      }

      if (search) {
        data = data.filter((p) =>
          p.name?.toLowerCase().includes(search.toLowerCase())
        );
      }

      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Could not load products right now.");
    } finally {
      setIsLoading(false);
    }
  };

  const availableBrands = useMemo(() => {
    const brands = products
      .map((product) => product.brand)
      .filter(Boolean);

    return ["All", ...new Set(brands)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (selectedBrand !== "All") {
      data = data.filter((product) => product.brand === selectedBrand);
    }

    if (availability === "In Stock") {
      data = data.filter((product) => (product.stockQuantity ?? 0) > 0);
    }

    if (availability === "Out of Stock") {
      data = data.filter((product) => (product.stockQuantity ?? 0) <= 0);
    }

    if (sortBy === "priceLowToHigh") {
      data.sort((left, right) => left.price - right.price);
    }

    if (sortBy === "priceHighToLow") {
      data.sort((left, right) => right.price - left.price);
    }

    if (sortBy === "nameAZ") {
      data.sort((left, right) => left.name.localeCompare(right.name));
    }

    return data;
  }, [products, selectedBrand, availability, sortBy]);

  return (
    <div className="bg-stone-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
      <h2 className="text-2xl font-bold mb-6">
        {category ? category : search ? `Results for "${search}"` : "Products"}
      </h2>

      {search ? (
        <p className="mb-6 text-sm text-slate-600">
          Showing matches for your search keyword across available products.
        </p>
      ) : null}

      <div className="mb-8 grid gap-4 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-3">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Brand</span>
          <select
            value={selectedBrand}
            onChange={(event) => setSelectedBrand(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          >
            {availableBrands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Availability</span>
          <select
            value={availability}
            onChange={(event) => setAvailability(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          >
            <option value="All">All</option>
            <option value="In Stock">In Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Sort By</span>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          >
            <option value="default">Recommended</option>
            <option value="priceLowToHigh">Price: Low to High</option>
            <option value="priceHighToLow">Price: High to Low</option>
            <option value="nameAZ">Name: A to Z</option>
          </select>
        </label>
      </div>

      <p className="mb-6 text-sm text-slate-600">
        Showing {filteredProducts.length} product{filteredProducts.length === 1 ? "" : "s"}.
      </p>

      {isLoading ? (
        <div className="rounded-3xl bg-white p-10 text-center text-slate-500 shadow-sm">
          Loading products...
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-100 bg-red-50 p-10 text-center text-red-600">
          {error}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center text-slate-500 shadow-sm">
          No products found for the current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.productId} product={product} />
          ))}
        </div>
      )}
      </div>
    </div>
  );
}

export default CategoryPage;
