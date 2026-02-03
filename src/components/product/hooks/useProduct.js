import { useEffect, useState } from "react";
import { getProducts } from "../../../api/productApi";

export const useProducts = ({ brand, model, year }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();

      const filtered = data.filter(p => {
        if (!brand || !model || !year) return true;

        return (
          p.compatibleWith.brand === brand &&
          p.compatibleWith.model === model &&
          p.compatibleWith.year === Number(year)
        );
      });

      setProducts(filtered);
    };

    fetchProducts();
  }, [brand, model, year]);

  return { products };
};
