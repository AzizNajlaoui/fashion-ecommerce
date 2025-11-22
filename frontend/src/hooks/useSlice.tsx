import { useState, useEffect } from "react";

export default function useSlice<T>(
  data: T[],
  isSmall: boolean,
  mobileCount = 3
) {
  const fullCount = data.length;
  const initialCount = isSmall ? mobileCount : fullCount;

  const [visibleCount, setVisibleCount] = useState(initialCount);

  useEffect(() => {
    setVisibleCount(isSmall ? mobileCount : fullCount);
  }, [isSmall, fullCount, mobileCount]);

  const isExpanded = visibleCount === fullCount;

  const toggleVisibleCount = () => {
    setVisibleCount((prev) => (prev === fullCount ? mobileCount : fullCount));
  };
  return {
    visibleCount,
    isExpanded,
    toggleVisibleCount,
  };
}
