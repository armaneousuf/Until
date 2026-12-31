import { useState } from "react";
import Main from "./Main";

export default function App() {
  const [events, setEvents] = useState([
    {
      id: crypto.randomUUID(),
      title: "New Year 2027",
      targetDate: "2027-01-01",
      createdAt: "2026-12-01",
    },
    {
      id: crypto.randomUUID(),
      title: "Portfolio launch",
      targetDate: "2027-01-21",
      createdAt: "2027-01-01",
    },
    {
      id: crypto.randomUUID(),
      title: "Exam day",
      targetDate: "2027-05-01",
      createdAt: "2026-12-31",
    },
    {
      id: crypto.randomUUID(),
      title: "Passed day",
      targetDate: "2026-12-01",
      createdAt: "2026-11-31",
    },
  ]);

  const handleRemove = (id) => {
    setEvents((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <main className="min-h-dvh flex justify-center items-center px-4 py-10">
      <Main handleRemove={handleRemove} events={events} />
    </main>
  );
}
