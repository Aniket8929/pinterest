import MasonryGrid from "../components/MasonryGrid";
import { useEffect, useState } from "react";
import PinSkeleton from "../components/PinSkeleton.jsx";
const data = [
  {
    _id: "1",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    title: "Mountain Nature",
    description: "Beautiful mountain landscape with river",
  },
  {
    _id: "2",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    title: "Workspace Setup",
    description: "Minimal desk setup inspiration",
  },
  {
    _id: "3",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
    title: "Street Photography",
    description: "Urban life captured in motion",
  },
  {
    _id: "4",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    title: "Forest Path",
    description: "Peaceful walk through the forest",
  },
  {
    _id: "5",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    title: "Ocean View",
    description: "Relaxing ocean waves and sunset",
  },
  {
    _id: "6",
    image: "https://images.unsplash.com/photo-1481349518771-20055b2a7b24",
    title: "City Lights",
    description: "Night city skyline with lights",
  },
  {
    _id: "7",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "Beach Paradise",
    description: "Crystal clear water and sand",
  },
  {
    _id: "8",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
    title: "Creative Desk",
    description: "Workspace with laptop and coffee",
  },
  {
    _id: "9",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    title: "Lake Reflection",
    description: "Mountains reflecting on lake water",
  },
  {
    _id: "10",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
    title: "Road Trip",
    description: "Open road surrounded by nature",
  },
  {
    _id: "11",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    title: "Foggy Forest",
    description: "Mystical forest covered in fog",
  },
  {
    _id: "12",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    title: "Snow Mountains",
    description: "Snow covered peaks in winter",
  }
];

function Home() {
  const [loading, setLoading] = useState(true);
  const [pins, setpins] = useState([])

  useEffect(()=>{
    setTimeout(()=>{
      setpins(data);
      setLoading(false)
    },300)
  },[])
  return (
    <div>
      <main className="p-4">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <PinSkeleton key={i} />
            ))}
          </div>
        ) : (
          <MasonryGrid pins={pins} />
        )}
      </main>
    </div>
  );
}

export default Home;
