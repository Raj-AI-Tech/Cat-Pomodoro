import { C } from "../../constants/theme";

export function PawPrint({ size = 14, color = C.peach, opacity = 0.4 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} opacity={opacity}>
      <ellipse cx="12" cy="17" rx="5.5" ry="5"/>
      <ellipse cx="5.5"  cy="10.5" rx="2.8" ry="3.5"/>
      <ellipse cx="18.5" cy="10.5" rx="2.8" ry="3.5"/>
      <ellipse cx="8.5"  cy="6"    rx="2.4" ry="3"/>
      <ellipse cx="15.5" cy="6"    rx="2.4" ry="3"/>
    </svg>
  );
}