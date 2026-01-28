import React from "react";

function Restcard({ value }) {
  return (
    <div>
      <img
      className="w-37 object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/" +
          value.imageId
        }
        alt=""
      />
    </div>
  );
}

export default Restcard;

