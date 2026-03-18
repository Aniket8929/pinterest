import { useEffect, useState } from "react";
import api from "../services/axios.js";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.jsx";
function Profile() {
  const [pins, setPins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { isAuth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuth) navigate("/auth");
    const fetchMyPins = async () => {
      try {
        const res = await api.get("/pins/mypin");
        setPins(res.data);
      } catch (err) {
        setError("Failed to load your pins");
      } finally {
        setLoading(false);
      }
    };

    fetchMyPins();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Your Pins</h1>

      {pins.length === 0 ? (
        <p>No pins found</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pins.map((pin) => (
            <div key={pin._id} className="rounded-xl overflow-hidden shadow">
              <img
                src={pin.image}
                alt={pin.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-2">
                <h2 className="font-semibold text-sm">{pin.title}</h2>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Profile;
