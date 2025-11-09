export default function Navbar({ search, setSearch, setSortBy }) {
  return (
    <nav className="sticky top-0 z-10 bg-purple-400 border-b-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] p-3">
      
      <div className="flex justify-between items-center mb-3">
        <h1 className="text-2xl font-bold text-white px-4 cursor-pointer">
          My Product
        </h1>
        <button className="bg-yellow-400 text-black font-semibold px-4 py-2 rounded-xl border-2 border-black shadow hover:bg-yellow-300 transition">
          Register
        </button>
      </div>

      
      <div className="flex flex-wrap justify-center items-center gap-3">
      
        <div className="flex items-center bg-white border-2 border-black rounded-xl shadow px-3 py-2 w-[280px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search something..."
            className="outline-none w-full text-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        
        <select
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-green-500 text-white font-semibold border-2 border-black rounded-xl shadow px-3 py-2 cursor-pointer hover:bg-green-600 transition"
        >
          <option value="default">Sort By</option>
          <option value="az">A - Z</option>
          <option value="za">Z - A</option>
          <option value="low-high">Termurah</option>
          <option value="high-low">Termahal</option>
        </select>
      </div>
    </nav>
  );
}
