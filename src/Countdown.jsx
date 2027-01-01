import { useEffect, useState } from "react";
import { getCountdown } from "./utils/date";

export default function Countdown({ targetDate }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const text = getCountdown(targetDate, now);
  return <span>{text}</span>;
}
