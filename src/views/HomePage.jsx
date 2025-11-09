import { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";
import Navbar from "../components/Navbar";
import gifLoading from "../assets/Bean Eater@1x-1.0s-200px-200px.svg";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("default");
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const limit = 12;

  async function fetchProducts() {
    try {
      setLoading(true);
      const query = `${search || ""} ${filter || ""}`.trim();

      const { data } = await axios.get(
        `https://api.p2.gc01aio.foxhub.space/apis/pub/products/products?limit=${limit}&page=${page}&q=${query}`
      );

      const fetched = data.data || [];
      const total = data.pagination?.totalData || 0; 
      const totalPageCount = Math.ceil(total / limit);

      setTotalPages(totalPageCount || (fetched.length < limit ? page : page + 1));

      
      if (sortBy === "az") fetched.sort((a, b) => a.title.localeCompare(b.title));
      else if (sortBy === "za") fetched.sort((a, b) => b.title.localeCompare(a.title));
      else if (sortBy === "low-high") fetched.sort((a, b) => a.price - b.price);
      else if (sortBy === "high-low") fetched.sort((a, b) => b.price - a.price);

      setProducts(fetched);
    } catch (error) {
      console.error("Gagal ambil produk:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [search, sortBy, page, filter]);

  
  const handleReset = () => {
    setSearch("");
    setSortBy("default");
    setFilter("");
    setPage(1);
  };

  
  const renderPaginationNumbers = () => {
    const pages = [];
    const maxToShow = 5; 
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, start + maxToShow - 1);

    for (let i = start; i <= end; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setPage(i)}
          className={`px-4 py-2 rounded-lg border shadow-sm font-medium ${
            i === page
              ? "bg-green-600 text-white border-green-700"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          {i}
        </button>
      );
    }

    return pages;
  };

  return (
    <>
      <Navbar search={search} setSearch={setSearch} setSortBy={setSortBy} />

      
      <div className="flex justify-center gap-3 mt-4 flex-wrap">
        {["", "lemari", "sepatu", "tas", "makanan"].map((cat) => (
          <button
            key={cat || "all"}
            onClick={() => {
              setPage(1);
              setFilter(cat);
            }}
            className={`px-4 py-2 rounded-xl border shadow-sm transition ${
              filter === cat
                ? "bg-green-600 text-white border-green-700"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {cat === "" ? "Semua" : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}

        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white border shadow-md"
        >
          Reset
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-[70vh]">
          <img src={gifLoading} alt="Loading..." className="w-1/5" />
        </div>
      ) : (
        <>
          <main className="my-8 px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.length > 0 ? (
              products.map((product) => <Card key={product.id} product={product} />)
            ) : (
              <p className="col-span-full text-center text-gray-500">
                Tidak ada produk ditemukan.
              </p>
            )}
          </main>

         
          <div className="flex justify-center items-center gap-3 mt-10 mb-16 flex-wrap">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className={`px-4 py-2 rounded-lg border shadow-md ${
                page === 1
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600 text-white"
              }`}
            >
              Prev
            </button>

            {renderPaginationNumbers()}

            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={page === totalPages || products.length < limit}
              className={`px-4 py-2 rounded-lg border shadow-md ${
                page === totalPages || products.length < limit
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600 text-white"
              }`}
            >
              Next
            </button>
          </div>
        </>
      )}
    </>
  );
}
