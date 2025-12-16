import { useEffect } from "react";

export default function useTitle(title) {
  useEffect(() => {
    if (!title) return;
    const prevTitle = document.title;
    document.title = title;

    return () => {
      document.title = prevTitle;
    };
  }, [title]);
}
