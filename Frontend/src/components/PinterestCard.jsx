import { Link } from "react-router-dom";

function PinterestCard({ _id: id, image, title, description }) {
  return (
    <Link to={`/pin/${id}`}>
      <div className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer">
        <img
          src={image}
          alt={title}
          className="w-full object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition flex items-start justify-end p-3">
          <button className="opacity-0 group-hover:opacity-100 transition bg-red-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-red-700">
            Save
          </button>
        </div>
        <div className="p-3">
          <h3 className="text-sm font-bold capitalize text-gray-900 line-clamp-2">
            {title}
          </h3>
          <p className="text-xs text-gray-500 mt-1 lowercase line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default PinterestCard;
