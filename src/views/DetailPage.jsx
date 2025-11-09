import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import axios from "axios";
import gifLoading from "../assets/Bean Eater@1x-1.0s-200px-200px.svg";
import Navbar from "../components/Navbar";

export default function DetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchDetail() {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `https://api.p2.gc01aio.foxhub.space/apis/pub/products/products/${id}`
      );
      setProduct(data.data || data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex justify-center items-center h-[calc(100vh-64px)]">
          <img src={gifLoading} alt="Loading..." className="w-1/5" />
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="flex justify-center items-center h-[calc(100vh-64px)]">
          <p className="text-xl font-semibold text-gray-600">
            Produk tidak ditemukan.
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto mt-10 p-6">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-lg font-bold bg-blue-500 text-white px-5 py-2 rounded-xl border-b-4 border-blue-700 hover:bg-blue-600 transition duration-150 active:border-b-2 active:translate-y-0.5"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="border-2 border-black rounded-2xl p-6 bg-yellow-100 shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col items-center">
          <img
            src={product.imgUrl || "/placeholder.png"}
            alt={product.name || "Product Image"}
            className="rounded-xl border-2 border-black mb-5 max-w-lg h-72 object-cover"
          />
          <h1 className="text-4xl font-extrabold mb-3 text-gray-800 text-center">
            {product.name || "No Name"}
          </h1>
          <hr className="border-t-2 border-black my-4 w-full" />
          <p className="text-lg font-medium mb-3 text-gray-700 leading-relaxed text-center">
            {product.description || "No description available."}
          </p>
          <div className="mt-6 p-4 bg-yellow-200 border-l-4 border-yellow-800 rounded-md w-full">
            <p className="text-2xl font-bold text-red-600">
              Harga: Rp {product.price?.toLocaleString("id-ID") || "N/A"}
            </p>
            <p className="mt-1 text-sm italic text-gray-600">
              Category: {product.category?.name || "No Category"}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
