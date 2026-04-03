import { useEffect, useState } from "react";
import HeroBanner from "../components/home/HeroBanner";
import Categories from "../components/home/Categories";
import DealSection from "../components/home/DealSection";
import API from "../services/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setHasError(false);
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching home products", err);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <HeroBanner />
      <Categories />
      <DealSection
        products={products.slice(0, 4)}
        isLoading={isLoading}
        hasError={hasError}
      />
    </div>
  );
}

export default Home;
