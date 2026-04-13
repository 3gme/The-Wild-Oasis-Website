"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

function Filter() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const filters = [
    { value: "all", label: "All" },
    { value: "small", label: "Small (up to 4)" },
    { value: "medium", label: "Medium (5-6)" },
    { value: "large", label: "Large (7+)" },
  ];

  const active = searchParams.get("capacity") ?? "all";
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const containerRef = useRef(null);
  const buttonRefs = useRef({});

  function handleFilterClick(filter) {
    const params = new URLSearchParams(searchParams);

    if (filter === "all") params.delete("capacity");
    else params.set("capacity", filter);

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  useEffect(() => {
    function updateIndicator() {
      const activeButton = buttonRefs.current[active];
      const container = containerRef.current;

      if (!activeButton || !container) return;

      setIndicatorStyle({
        left: activeButton.offsetLeft,
        width: activeButton.offsetWidth,
      });
    }

    updateIndicator();
    window.addEventListener("resize", updateIndicator);

    return () => window.removeEventListener("resize", updateIndicator);
  }, [active]);

  return (
    <div className="mb-10 flex">
      <div ref={containerRef} className="relative ml-auto inline-flex">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 top-0 z-0 bg-primary-800 transition-all duration-300 ease-in-out"
          style={indicatorStyle}
        />

        {filters.map((filter) => (
          <button
            key={filter.value}
            ref={(el) => (buttonRefs.current[filter.value] = el)}
            className={`relative z-10 border border-primary-800 px-4 py-2 transition-colors duration-300 ${
              active === filter.value ? "text-primary-100" : ""
            } hover:bg-primary-700 hover:text-primary-100`}
            onClick={() => handleFilterClick(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Filter;
