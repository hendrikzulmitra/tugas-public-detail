import { Link } from "react-router";

export default function Card({ product }) {
  return (
    <div className="bg-white border-2 border-black rounded-2xl p-4 shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:scale-105 transition">
      <Link to={`/detail/${product.id}`}>
        <img
          src={product.imgUrl}
          alt={product.name}
          className="w-full h-48 object-cover rounded-xl mb-3 border border-black"
        />
        <h3 className="text-lg font-bold">{product.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
        <p className="font-semibold mt-2">
          Rp {product.price?.toLocaleString("id-ID")}
        </p>
      </Link>
    </div>
  );
}
