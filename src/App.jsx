import { useState } from "react";
import Main from "./Main";
import { toDateKey } from "./utils/date";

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
      createdAt: "2026-11-30",
    },
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [targetDate, setTargetDate] = useState("");

  const handleRemove = (id) => {
    setEvents((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim() || !targetDate) return;
    setEvents((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        targetDate,
        createdAt: toDateKey(new Date()),
      },
    ]);
    (setTitle(""), setTargetDate(""), setIsOpen(false));
  };

  return (
    <main className="min-h-dvh flex justify-center items-center px-4 py-10">
      <Main handleRemove={handleRemove} events={events} setIsOpen={setIsOpen} />
      {isOpen && (
        <div className="fixed inset-0 bg-stone-950/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <form onSubmit={handleAdd}>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full outline rounded-xl p-2 mb-3"
              />
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full outline rounded-xl p-2"
              />
              <div className="flex justify-between items-center mt-5">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-2 py-1 text-[15px] bg-stone-600/30 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-2 py-1 text-[15px] bg-stone-600/30 rounded-xl cursor-pointer"
                >
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
