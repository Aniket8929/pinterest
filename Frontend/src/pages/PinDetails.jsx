import MasonryGrid from "../components/MasonryGrid.jsx";

function PinDetails() {
  const pin = {
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
    title: "Mountain Nature",
    description: "Beautiful landscape inspiration.",
    user: "John Doe",
    avatar: "https://i.pravatar.cc/40",
  };

  const similarPins = [
    {
      _id: "1",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400",
    },
    {
      _id: "2",
      image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400",
    },
    {
      _id: "3",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
    },
    {
      _id: "4",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=400",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">

      <div className="bg-white rounded-3xl shadow-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        <div>
          <img
            src={pin.image}
            alt={pin.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 flex flex-col gap-4">

          <h1 className="text-2xl font-bold">{pin.title}</h1>

          <p className="text-gray-600 text-sm">
            {pin.description}
          </p>

          {/* USER */}
          <div className="flex items-center gap-3 mt-2">
            <img
              src={pin.avatar}
              className="w-10 h-10 rounded-full"
            />
            <span className="font-semibold">{pin.user}</span>
          </div>

          {/* BUTTON */}
          <button className="mt-4 bg-red-600 hover:bg-red-700 text-white rounded-full px-6 py-2 w-fit">
            Save
          </button>

        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">More like this</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {similarPins.map((item) => (
            <img
              key={item._id}
              src={item.image}
              className="rounded-xl object-cover w-full cursor-pointer hover:opacity-90 transition"
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default PinDetails;