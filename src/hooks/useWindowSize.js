import { useState, useEffect } from "react";

export function useWindowSize() {
  const [sz, setSz] = useState({ w: window.innerWidth });
  useEffect(() => {
    const fn = () => setSz({ w: window.innerWidth });
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return sz;
}