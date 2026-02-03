export const useIsMobile = (breakpoint = 768) => {
  if (typeof window === "undefined") return false;
  return window.matchMedia(`(max-width: ${breakpoint}px)`).matches;
};
