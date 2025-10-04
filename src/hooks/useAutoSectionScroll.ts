import { useEffect } from "react";
import useSmoothScroll from "./useSmoothScroll";

export default function useAutoSectionScroll(sectionIds: string[], duration = 1000) {
  const scrollTo = useSmoothScroll();

  useEffect(() => {
    (window as any)._currentSectionIndex = (window as any)._currentSectionIndex ?? 0;
    let isScrolling = false;

    function handleWheel(e: WheelEvent) {
      if (isScrolling || (window as any)._disableAutoSnap) return;
      isScrolling = true;

      let currentIndex = (window as any)._currentSectionIndex;

      if (e.deltaY > 0 && currentIndex < sectionIds.length - 1) {
        currentIndex++;
        scrollTo(sectionIds[currentIndex], duration);
      } else if (e.deltaY < 0 && currentIndex > 0) {
        currentIndex--;
        scrollTo(sectionIds[currentIndex], duration);
      }

      (window as any)._currentSectionIndex = currentIndex;

      setTimeout(() => {
        isScrolling = false;
      }, duration + 100);
    }

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [scrollTo, sectionIds, duration]);
}
