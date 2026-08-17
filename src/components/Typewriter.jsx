import { useEffect, useRef, useState } from "react";

export default function Typewriter({
  messages = [],
  prefix = "",
  typeMs = 75,
  deleteMs = 38,
  holdMs = 2200,
  gapMs = 500,
  startDelay = 400,
  className = "",
}) {
  const [text, setText] = useState("");
  const state = useRef({ mi: 0, t: "", deleting: false });

  useEffect(() => {
    let cancelled = false;
    let timer;

    const step = () => {
      if (cancelled) return;
      const msgs = messages.length ? messages : [""];
      const s = state.current;
      const full = msgs[((s.mi % msgs.length) + msgs.length) % msgs.length] ?? "";

      if (!s.deleting) {
        if (s.t.length < full.length) {
          s.t = full.slice(0, s.t.length + 1);
          setText(s.t);
          timer = setTimeout(step, typeMs);
        } else {
          s.deleting = true;
          timer = setTimeout(step, holdMs);
        }
      } else if (s.t.length > 0) {
        s.t = full.slice(0, s.t.length - 1);
        setText(s.t);
        timer = setTimeout(step, deleteMs);
      } else {
        s.deleting = false;
        s.mi += 1;
        timer = setTimeout(step, gapMs);
      }
    };

    timer = setTimeout(step, startDelay);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [messages, typeMs, deleteMs, holdMs, gapMs, startDelay]);

  return (
    <div className={`typewriter${className ? ` ${className}` : ""}`} aria-live="polite">
      {prefix ? <span className="tw-prefix">{prefix}</span> : null}
      <span className="tw-text">{text}</span>
      <span className="tw-caret" aria-hidden="true" />
    </div>
  );
}