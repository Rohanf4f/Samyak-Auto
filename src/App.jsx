import { useState } from "react";
import { useCars } from "./hooks/useCars";
import ProductList from "./components/product/ProductList";
import CarBrandFilter from "./components/filters/CarBrandFilter";
import CarModelFilter from "./components/filters/CarModelFilter";
import YearFilter from "./components/filters/YearFilter";

function App() {
  const { cars } = useCars();

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");

  const selectedCar = cars.find(c => c.brand === brand);
  const models = selectedCar ? selectedCar.models.map(m => m.name) : [];
  const years =
    selectedCar?.models.find(m => m.name === model)?.years || [];

  return (
    <>
      <h1>Car Parts Store</h1>

      <CarBrandFilter
        brands={cars.map(c => c.brand)}
        selectedBrand={brand}
        onChange={(value) => {
          setBrand(value);
          setModel("");
          setYear("");
        }}
      />

      <CarModelFilter
        models={models}
        selectedModel={model}
        onChange={(value) => {
          setModel(value);
          setYear("");
        }}
      />

      <YearFilter
        years={years}
        selectedYear={year}
        onChange={setYear}
      />

      <ProductList brand={brand} model={model} year={year} />
    </>
  );
}

export default App;
