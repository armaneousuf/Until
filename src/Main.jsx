import Trash from "../src/svgs/Trash";
export default function Main({ handleRemove, events }) {
  return (
    <div className="w-full max-w-5xl">
      <header className="flex justify-between items-center py-5 border-b-2 border-black/10">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl">Until</h1>
          <p className="text-xs text-[#5E5D57]">Wed, 30 Dec 2026</p>
        </div>
        <button className="outline-none p-2 bg-white/75 rounded-xl cursor-pointer">
          + Add Event
        </button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
        <div className="bg-white p-5 rounded-xl">
          <div className="flex justify-between items-start gap-2">
            <div>
              <h2 className="text-[16px]">New Year 2027</h2>
              <p className="text-[13px] mt-2 text-black/60">Fri, 1 Jan 2027</p>
            </div>
            <Trash className="cursor-pointer" type="button" />
          </div>
          <p className="text-2xl mt-2">1 day · 07h 52m</p>
          <div>
            <div>progress bar coming</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl">
          <div className="flex justify-between items-start gap-2">
            <div>
              <h2 className="text-[16px]">New Year 2027</h2>
              <p className="text-[13px] mt-2 text-black/60">Fri, 1 Jan 2027</p>
            </div>
            <Trash className="cursor-pointer" type="button" />
          </div>
          <p className="text-2xl mt-2">1 day · 07h 52m</p>
          <div>
            <div>progress bar coming</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl">
          <div className="flex justify-between items-start gap-2">
            <div>
              <h2 className="text-[16px]">New Year 2027</h2>
              <p className="text-[13px] mt-2 text-black/60">Fri, 1 Jan 2027</p>
            </div>
            <Trash className="cursor-pointer" type="button" />
          </div>
          <p className="text-2xl mt-2">1 day · 07h 52m</p>
          <div>
            <div>progress bar coming</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl">
          <div className="flex justify-between items-start gap-2">
            <div>
              <h2 className="text-[16px]">New Year 2027</h2>
              <p className="text-[13px] mt-2 text-black/60">Fri, 1 Jan 2027</p>
            </div>
            <Trash className="cursor-pointer" type="button" />
          </div>
          <p className="text-2xl mt-2">1 day · 07h 52m</p>
          <div>
            <div>progress bar coming</div>
          </div>
        </div>
      </div>
    </div>
  );
}
