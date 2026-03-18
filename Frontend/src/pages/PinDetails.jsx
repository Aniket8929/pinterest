import { useParams } from "react-router-dom";
import MasonryGrid from "../components/MasonryGrid.jsx";
import { useEffect, useState } from "react";
import { getPin, getsimilarPins } from "../services/api.service.js";

function PinDetails() {
  const { id } = useParams();

  const [pin, setPin] = useState(null);
  const [similarPins, setSimilarPins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    const fetchAll = async () => {
      setLoading(true);
      setError(null);
      try {
        const [pinRes, similarRes] = await Promise.all([
          getPin(id),
          getsimilarPins(id),
        ]);
        if (!cancelled) {
          setPin(pinRes.data);
          setSimilarPins(similarRes.data);
        }
      } catch (err) {
        if (!cancelled) setError("Failed to load. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [id]);
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6 animate-pulse">
        <div className="bg-white rounded-3xl shadow-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="bg-gray-200 h-96 w-full" />
          <div className="p-6 flex flex-col gap-4">
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-2/3" />
            <div className="flex items-center gap-3 mt-2">
              <div className="w-10 h-10 rounded-full bg-gray-200" />
              <div className="h-4 bg-gray-200 rounded w-24" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6 flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <p className="text-red-500 text-lg font-medium">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-red-600 hover:bg-red-700 text-white rounded-full px-6 py-2 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!pin) {
    return (
      <div className="max-w-7xl mx-auto p-6 text-center text-gray-500 mt-20">
        No pin data available.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-white rounded-3xl shadow-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        <div className="bg-gray-100 min-h-64">
          {imgError ? (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
              Image unavailable
            </div>
          ) : (
            <img
              src={pin.image}
              alt={pin.title || "Pin image"}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          )}
        </div>
        <div className="p-6 flex flex-col gap-4">
          <h1 className="text-2xl font-bold capitalize">
            {pin.title || "Untitled"}
          </h1>
          {pin.description && (
            <p className="text-gray-600 text-sm">{pin.description}</p>
          )}
          {/* User */}
          {pin.user && (
            <div className="flex items-center gap-3 mt-2">
              <img
                src={pin.profileImage}
                alt={pin.user}
                className="w-10 h-10 rounded-full object-cover bg-gray-200"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${pin.user}`;
                }}
              />
              <span className="font-semibold">{pin.user}</span>
            </div>
          )}
          <button className="mt-4 bg-red-600 hover:bg-red-700 active:scale-95 text-white rounded-full px-6 py-2 w-fit transition-all">
            Save
          </button>
        </div>
      </div>
      {similarPins.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">More like this</h2>
          <MasonryGrid pins={similarPins} />
        </div>
      )}
    </div>
  );
}
export default PinDetails;
