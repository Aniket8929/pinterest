import MasonryGrid from "../components/MasonryGrid";
import { useEffect, useState } from "react";
import PinSkeleton from "../components/PinSkeleton.jsx";
import { getPins } from "../services/api.service.js";

function Home() {
  const [loading, setLoading] = useState(true);
  const [pins, setPins] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPins = async () => {
      try {
        setLoading(true);
        const res = await getPins();
        setPins(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load pins");
      } finally {
        setLoading(false);
      }
    };
    fetchPins();
  }, []);

  return (
    <div>
      <main className="p-4">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <PinSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : (
          <MasonryGrid pins={pins} />
        )}
      </main>
    </div>
  );
}

export default Home;
