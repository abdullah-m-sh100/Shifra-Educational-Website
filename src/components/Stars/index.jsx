import { FaStar } from "react-icons/fa";

const base = { display: "inline-flex", gap: 2, lineHeight: 1 };

/** Five-star display. `value` is 0–5. */
export default function Stars({ value, size = 15 }) {
  return (
    <span
      style={base}
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <FaStar
          key={n}
          size={size}
          aria-hidden
          style={{ color: n <= value ? "var(--gold-500)" : "var(--line-strong)" }}
        />
      ))}
    </span>
  );
}
