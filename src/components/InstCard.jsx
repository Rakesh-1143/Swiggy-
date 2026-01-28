import React from "react";

function InstCard({ value }) {
  return (
    <div>
      <img
        className="min-w-36 object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/" +
          value.imageId
        }
        alt=""
      />
      <p className="text-center font-bold text-gray-700 text-xl mt-2">{value.description}</p>
    </div>
  );
}

export default InstCard;
