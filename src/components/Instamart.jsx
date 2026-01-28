import React from "react";
import { imageGridCards } from "../utils/InstamartCards";
import InstCard from "./InstCard";
function Instamart() {
  return (
    <div className="max-w-[80%] mx-auto mt-30">
      <p className="text-2xl font-medium text-black/90 mb-4">
        Shop groceries on Instamart
      </p>
      <div className="flex flex-nowrap gap-3 overflow-x-auto scrollbar-hide">
        {imageGridCards.map((instcard) => (
          <InstCard key={instcard.id} value={instcard}></InstCard>
        ))}
      </div>
    </div>
  );
}

export default Instamart;
