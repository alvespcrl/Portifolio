export default function Pokeball({ size = '1.2em', spin = false, className = '' }) {
  return (
    <span
      className={`pokeball${spin ? ' pokeball-spin' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--size': size }}
      aria-hidden="true"
    />
  );
}