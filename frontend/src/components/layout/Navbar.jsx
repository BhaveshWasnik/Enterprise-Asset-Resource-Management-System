export default function Navbar() {
  return (
    <div className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">

      <h2 className="text-lg font-semibold">
        Enterprise Asset Management
      </h2>

      <div className="flex items-center gap-3">

        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"></div>

      </div>

    </div>
  );
}