import React from "react";
import { Foodcategories, Grocerycategories } from "../utils/Categories.js";

function CitiesDelivery() {
  return (
    <div className="max-w-[70%] mx-auto">
      <div className="h-80 overflow-y-auto scrollbar-hide">
        <p className="text-2xl font-bold text-black/80">
          Cities with food delivery
        </p>
        <div className="mt-5 flex flex-wrap gap-5 ">
          {Foodcategories.map((data, index) => (
            <div>
              <p
                className="border p-3 border-gray-300 w-50 text-center text-gray-600 font-bold text-base rounded-xl"
                key={index}
              >
                {data.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="h-80 mt-15 overflow-y-auto scrollbar-hide">
        <p className="text-2xl font-bold text-black/80">
          Cities with grocery delivery
        </p>
        <div className="mt-5 flex flex-wrap gap-5 ">
          {Grocerycategories.map((data, index) => (
            <div>
              <p
                className="border p-3 border-gray-300 w-50 text-center text-gray-600 font-bold text-base rounded-xl"
                key={index}
              >
                {data.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CitiesDelivery;
