const CarBrandFilter = ({brands, selectedBrand, onChange}) =>{
    return (
        <select value={selectedBrand} onChange={(e) => onChange(e.target.value)}>
            <option value="">All Brands</option>
            {brands.map((brand) => (
                <option key={brand} value={brand}>{brand}</option>
            ))}
        </select>
    );
};

export default CarBrandFilter;