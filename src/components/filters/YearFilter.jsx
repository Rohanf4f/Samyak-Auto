const YearFilter = ({ years, selectedYear, onChange }) => {
  return (
    <select value={selectedYear} onChange={e => onChange(e.target.value)}>
      <option value="">Select Year</option>
      {years.map(year => (
        <option key={year} value={year}>{year}</option>
      ))}
    </select>
  );
};

export default YearFilter;
