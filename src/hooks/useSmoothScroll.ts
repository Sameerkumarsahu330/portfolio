import { useCallback } from "react";

export default function useSmoothScroll() {
    const scrollToElement = useCallback((id: string, duration = 800) => {
        const target = document.getElementById(id);
        if(!target) return;

        const startY = window.pageYOffset;
        const targetY = target.getBoundingClientRect().top + startY;
        const distance = targetY - startY;
        let startTime: number | null = null;

        function animate(currentTime: number){
            if(startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);

            const ease = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3/2;

            window.scrollTo(0, startY + distance * ease);

            if(timeElapsed < duration){
                requestAnimationFrame(animate);
            }
        }

        requestAnimationFrame(animate);
    }, []);

    return scrollToElement;
}