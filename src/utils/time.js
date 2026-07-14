export function pad(n) { return String(n).padStart(2, "0"); }
export function fmt(s) { return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; }