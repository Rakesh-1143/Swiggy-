import React from "react";
import { DineoutCards } from "../utils/DineoutCards.js";
import DineoutCard from "./DineoutCard.jsx";
function Dineout() {
  return (
    <div className="max-w-[80%] mx-auto mt-30">
      <p className="font-medium text-2xl text-black/90 mb-10 ">
        Discover best restaurants on Dineout
      </p>
      <div className="flex gap-5 flex-nowrap overflow-x-auto scrollbar-hide">
        {DineoutCards.map((value) => (
          <DineoutCard key={value.info.id} value={value}></DineoutCard>
        ))}
      </div>
    </div>
  );
}

export default Dineout;
