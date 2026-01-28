// import React from "react";
import { imageGridCards } from "../utils/GridCards.js";
import Restcard from "./Restcard.jsx";

function OurFood() {
  // group images into pairs
  const groupedCards = [];
  for (let i = 0; i < imageGridCards.length; i += 2) {
    groupedCards.push(imageGridCards.slice(i, i + 2));
  }

  return (
    <div className="max-w-[80%] mx-auto pt-25">
      <p className="text-2xl font-bold text-black/80">
        Order our best food options
      </p>
      <div className="flex overflow-x-auto gap-10 scrollbar-hide py-4">
        {groupedCards.map((pair, index) => (
          <div key={index} className="flex flex-col gap-y-4 flex-shrink-0">
            {pair.map((card) => (
              <Restcard key={card.id} value={card} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export default OurFood;
