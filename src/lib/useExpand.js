import { useLayoutEffect, useRef, useState } from "react";

// Open/closed state for a card. Closing a long card brings its top back into view,
// so the reader is not left far down the page.
export const useExpand = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const restore = useRef(false);

  useLayoutEffect(() => {
    if (!restore.current) return;
    restore.current = false;
    ref.current?.scrollIntoView({ behavior: "instant" });
  }, [open]);

  const toggle = () => {
    restore.current = open && ref.current?.getBoundingClientRect().top < 0;
    setOpen(!open);
  };
  return { open, toggle, ref };
};
