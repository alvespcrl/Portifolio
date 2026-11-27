// Barrinhas de equalizador animadas (decorativas).
export default function Equalizer() {
  return (
    <span className="eq" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ '--i': i }} />
      ))}
    </span>
  );
}