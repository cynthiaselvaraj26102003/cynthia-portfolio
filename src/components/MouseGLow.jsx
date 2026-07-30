import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed w-72 h-72 rounded-full bg-blue-400/10 blur-[120px] z-0 transition-all duration-150"
      style={{
        left: position.x - 140,
        top: position.y - 140,
      }}
    />
  );
}