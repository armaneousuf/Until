export default function Main() {
  return (
    <div className="w-full max-w-5xl border">
      <header className="flex justify-between items-center py-5">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl">Until</h1>
          <p className="text-xs text-[#5E5D57]">Wed, 30 Dec 2026</p>
        </div>
        <button className="outline-none p-2 bg-white/75 rounded-xl cursor-pointer">+ Add Event</button>
      </header>
    </div>
  );
}
