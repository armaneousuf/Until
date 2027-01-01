import { useEffect, useState } from "react";
import Main from "./Main";
import { toDateKey } from "./utils/date";

const loadFromLS = () => {
  const saveData = localStorage.getItem("until");
  return saveData ? JSON.parse(saveData) : [];
};

export default function App() {
  const [events, setEvents] = useState(loadFromLS);
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [targetDate, setTargetDate] = useState("");

  useEffect(() => {
    localStorage.setItem("until", JSON.stringify(events));
  }, [events]);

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
    setTitle("");
    setTargetDate("");
    setIsOpen(false);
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
                placeholder="Event name!"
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
