import { useEffect, useState } from "react";
import { terminalLines } from "../data/content";

const STEP_MS = 340;

export default function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    const timer = setInterval(() => {
      setVisibleCount((c) => {
        if (c >= terminalLines.length) {
          clearInterval(timer);
          return c;
        }
        return c + 1;
      });
    }, STEP_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-bar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="title">edward@portfolio: ~/security</span>
      </div>
      <div className="terminal-body">
        {terminalLines.slice(0, visibleCount).map((line, i) => (
          <div className="line" key={i}>
            <span className={line.cls || ""}>{line.text}</span>
          </div>
        ))}
        <div className="line">
          <span className="cursor" />
        </div>
      </div>
    </div>
  );
}