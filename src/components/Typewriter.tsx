"use client";

import { useEffect, useState } from "react";

// Types each phrase in turn, erasing between them, and settles on the last one.
// Assistive tech and crawlers get the final phrase; the longest phrase reserves
// the space so nothing shifts while typing.
export default function Typewriter({
  phrases,
  active = true,
  delay = 0,
  speed = 60,
  hold = 1400,
  caret = "typing",
}: {
  phrases: string[];
  active?: boolean;
  delay?: number;
  speed?: number;
  hold?: number;
  caret?: "typing" | "always";
}) {
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const key = phrases.join("\n");

  useEffect(() => {
    if (!active) return;
    const list = key.split("\n");
    const last = list.length - 1;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(list[last]);
      return;
    }

    let timer: ReturnType<typeof setTimeout>;
    let phrase = 0;
    let length = 0;
    let erasing = false;

    const tick = () => {
      setTyping(true);
      length += erasing ? -1 : 1;
      setText(list[phrase].slice(0, length));

      if (!erasing && length === list[phrase].length) {
        if (phrase === last) {
          setTyping(false);
          return;
        }
        erasing = true;
        timer = setTimeout(tick, hold);
      } else if (erasing && length === 0) {
        erasing = false;
        phrase += 1;
        timer = setTimeout(tick, speed * 4);
      } else {
        timer = setTimeout(tick, erasing ? speed / 2 : speed);
      }
    };

    setText("");
    timer = setTimeout(tick, delay);
    return () => clearTimeout(timer);
  }, [key, active, delay, speed, hold]);

  const longest = phrases.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <span className="inline-grid">
      <span className="sr-only">{phrases[phrases.length - 1]}</span>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {longest}
      </span>
      <span aria-hidden className="col-start-1 row-start-1">
        {text}
        {(typing || caret === "always") && <span className="caret ml-0.5" />}
      </span>
    </span>
  );
}
