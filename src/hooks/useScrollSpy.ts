import { useEffect, useState } from "react";

export function useScrollSpy(ids: readonly string[], offset = 140) {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.scrollY + offset;
        let current = ids[0] ?? "";

        for (const id of ids) {
          const element = document.getElementById(id);
          if (!element) continue;

          const top = element.getBoundingClientRect().top + window.scrollY;
          if (top <= marker) current = id;
        }

        setActive(current);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids, offset]);

  return active;
}
