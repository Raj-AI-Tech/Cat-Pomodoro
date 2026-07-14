import { C } from "../../constants/theme";

export function DotPattern({ color = C.peachPale }) {
  return (
    <svg
      style={{ position:"absolute", top:0, right:0, width:"120px", height:"120px", opacity:0.6, pointerEvents:"none", borderRadius:"0 28px 0 0", overflow:"hidden" }}
      viewBox="0 0 120 120"
    >
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 6 }).map((_, col) => (
          <circle key={`${row}-${col}`}
            cx={col * 20 + 10} cy={row * 20 + 10}
            r="2.5" fill={color}
          />
        ))
      )}
    </svg>
  );
}