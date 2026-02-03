const CarModelFilter = ({ models, selectedModel, onChange }) => {
  return (
    <select value={selectedModel} onChange={e => onChange(e.target.value)}>
      <option value="">Select Model</option>
      {models.map(model => (
        <option key={model} value={model}>{model}</option>
      ))}
    </select>
  );
};

export default CarModelFilter;
