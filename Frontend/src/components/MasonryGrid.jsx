import { useEffect, useState } from "react";
import PinterestCard from "./PinterestCard.jsx";

 function MasonryGrid({ pins }) {
  const [columns, setColumns] = useState(4);
  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth > 1200) setColumns(4);
      else if (window.innerWidth > 900) setColumns(3);
      else if (window.innerWidth > 600) setColumns(2);
      else setColumns(1);
    };
    updateColumns();
    window.addEventListener("resize", updateColumns);

    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  const columnArray = Array.from({ length: columns }, () => []);  
  pins.forEach((pin, index) => {
    columnArray[index % columns].push(pin);
  });
  return (
    <div className="flex gap-4 p-4">
      {columnArray.map((col, i) => (
        <div key={i} className="flex flex-col gap-4 flex-1">
          {col.map((pin) => (
            <PinterestCard key={pin._id} {...pin} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default MasonryGrid;