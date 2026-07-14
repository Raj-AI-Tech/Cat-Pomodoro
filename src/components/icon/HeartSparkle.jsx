import { C } from "../../constants/theme";

export function HeartSparkle({ size = 10, color = C.rose, style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
      <path d="M12 21.6C12 21.6 2 14.4 2 8a5 5 0 0 1 10 0 5 5 0 0 1 10 0c0 6.4-10 13.6-10 13.6z"/>
    </svg>
  );
}