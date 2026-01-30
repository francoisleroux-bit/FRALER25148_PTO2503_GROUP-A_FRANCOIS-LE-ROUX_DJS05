/**
 * Season dropdown selector. */
export default function SeasonPicker({ seasons, selectedIndex, onChange }) {
  return (
    <select
      className="select"
      value={selectedIndex}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      {seasons.map((_, idx) => (
        <option key={idx} value={idx}>
          Season {idx + 1}
        </option>
      ))}
    </select>
  );
}
