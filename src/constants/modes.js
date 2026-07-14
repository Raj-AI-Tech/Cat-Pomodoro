import { C } from "./theme";
export const MODES = {
  WORK: {
    key:"WORK", label:"Focus", minutes:25,
    accent:  C.peach,
    accentS: C.peachSoft,
    pale:    C.peachPale,
    grad:    "linear-gradient(135deg, #e8866a 0%, #f2a98a 100%)",
    shadow:  "rgba(232,134,106,0.32)",
    catColor:"#e8866a",
  },
  SHORT_BREAK: {
    key:"SHORT_BREAK", label:"Short Break", minutes:5,
    accent:  C.mint,
    accentS: C.mintSoft,
    pale:    C.mintPale,
    grad:    "linear-gradient(135deg, #6bac8f 0%, #8fc9a8 100%)",
    shadow:  "rgba(107,172,143,0.3)",
    catColor:"#6bac8f",
  },
  LONG_BREAK: {
    key:"LONG_BREAK", label:"Long Break", minutes:15,
    accent:  C.lavender,
    accentS: "#b3a6d6",
    pale:    C.lavPale,
    grad:    "linear-gradient(135deg, #9b8ec4 0%, #b3a6d6 100%)",
    shadow:  "rgba(155,142,196,0.3)",
    catColor:"#9b8ec4",
  },
};
