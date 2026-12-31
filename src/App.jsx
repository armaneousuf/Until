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
  const [isOpen, setIsOpen] = useState(false);

  const handleRemove = (id) => {
    setEvents((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <main className="min-h-dvh flex justify-center items-center px-4 py-10">
      <Main handleRemove={handleRemove} events={events} setIsOpen={setIsOpen} />
      {isOpen && (
        <div className="fixed inset-0 bg-stone-950/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 bg-stone-600/40 rounded cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
