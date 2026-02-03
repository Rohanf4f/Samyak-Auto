import { useProducts } from "./hooks/useProducts";

const ProductList = ({ brand, model, year }) => {
  const { products } = useProducts({ brand, model, year });

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>Price: {product.price}</p>
          <p>Brand: {product.brand}</p>
          <p>
            Compatible With: {product.compatibleWith.brand}{" "}
            {product.compatibleWith.model} ({product.compatibleWith.year})
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
