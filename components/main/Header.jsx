export default function Header() {
    return (
        <div className="flex justify-between items-center text-white px-10 py-2 rounded-2xl">
            <h1>Dashboard</h1>
            <div className="flex gap-5">
                <input type="text" placeholder="search ticket" className="outline-0 border border-white/15 px-3 py-2 rounded-xl bg-white/5 shadow-xs shadow-neutral-900"/>
                <button className="bg-linear-to-r from-indigo-500 to-violet-500 px-7 rounded-xl cursor-pointer shadow-indigo-500 shadow-[0px_0px_5px_0px_rgba(0,0,0,0.3)]">Search</button>
                <span></span>
            </div>
        </div>
    )
}