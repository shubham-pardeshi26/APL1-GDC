export default function PersonalityCard({ personality, selected, onClick }) {
  return (
    <div
      className={`card ${selected ? "selected" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" ? onClick() : null)}
    >
      <h3>{personality.name}</h3>
      <p>{personality.blurb}</p>
    </div>
  );
}
