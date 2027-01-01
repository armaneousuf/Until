import Trash from "../src/svgs/Trash";
import Countdown from "./Countdown";
import { today, formatDate, getDaysLeft, getProgress } from "./utils/date";
export default function Main({ handleRemove, events, setIsOpen }) {
  return (
    <div className="w-full max-w-5xl">
      <header className="flex justify-between items-center py-5 border-b-2 border-black/10">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl">Until</h1>
          <p className="text-xs text-[#5E5D57]">{today()}</p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="outline-none p-2 bg-white/75 rounded-xl cursor-pointer"
        >
          + Add Event
        </button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
        {events.length === 0 && (
          <p className="text-stone-950/70 text-center col-span-full mt-5">
            No events yet! Add one!
          </p>
        )}
        {events.map((event) => {
          const daysLeft = getDaysLeft(event.targetDate);
          const isPassed = daysLeft < 0;
          return (
            <div
              key={event.id}
              className={`${isPassed ? "bg-[#5E5D57]/20" : "bg-white"} p-5 rounded-xl`}
            >
              <div className="flex justify-between items-start gap-2">
                <div>
                  <div className="flex gap-2">
                    <h2 className="text-[16px] font-bold">{event.title}</h2>
                    {isPassed && (
                      <span className="text-xs bg-white text-stone-600 px-2 py-0.5 rounded border border-black/5">
                        Passed
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] mt-2 text-black/60">
                    {formatDate(event.targetDate)}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove(event.id)}
                  className="hover:circle hover:bg-stone-950/10 transition-colors hover:duration-300 cursor-pointer"
                  type="button"
                  aria-label="Delete event"
                >
                  <Trash className="size-5" />
                </button>
              </div>
              <div className="text-2xl mt-3 tabular-nums font-semibold tracking-tight">
                {isPassed ? (
                  <span className="text-black/50">
                    {Math.abs(daysLeft)}{" "}
                    {Math.abs(daysLeft) === 1 ? "day" : "days"} ago
                  </span>
                ) : daysLeft === 0 ? (
                  "Today!"
                ) : daysLeft <= 2 ? (
                  <Countdown targetDate={event.targetDate} />
                ) : (
                  `${daysLeft} days`
                )}
              </div>
              <div className="w-full h-1.5 rounded-full bg-stone-950/15 overflow-hidden mt-4">
                <div
                  className="h-full rounded-full bg-[#4A5D4E] transition-all duration-300"
                  style={{
                    width: `${getProgress(event.createdAt, event.targetDate)}%`,
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
