import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Jump (don't glide) to the top on navigation — the page transition supplies
// the motion, and `scroll-behavior: smooth` would otherwise animate the jump.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
