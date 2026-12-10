import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/*
 * The router swaps pages without reloading, so the browser keeps the old scroll
 * position. Start every newly opened page at the top. Back and Forward (POP)
 * are left to the browser, so returning to a list lands where you left it.
 * Links to an anchor (#section) are left alone too.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType === "POP" || hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, navigationType]);

  return null;
};

export default ScrollToTop;
