import React from "react";
import { Link } from "react-router-dom";

function Rcard({ data }) {
  return (
    <Link to={`/city/delhi/${data.id}`}>
      <div className="max-w-[280] border-1  border-gray-100 shadow shadow-gray-200 rounded-2xl p-1 transition-transform duration-300 hover:scale-95">
        <div>
          <img
            className="w-100 h-40  rounded-xl"
            src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${data.cloudinaryImageId}`}
            alt=""
          />
        </div>
        <div className="w-[95%] mx-auto">
          <div>
            <span className="font-bold text-xl truncate block">
              {data.name}
            </span>
          </div>
          <div className="flex gap-2 items-center font-medium text-lg text-base">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="12" fill="#22fa5f" />
              <path
                d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.48L12 17.77l-5.8 3.05 1.11-6.48-4.7-4.58 6.49-.94L12 2.5z"
                fill="white"
              />
            </svg>
            <span>{data.avgRating}</span>
            <span>{data.sla.slaString}</span>
          </div>
          <div className="text-gray-500 font-medium truncate block">
            {data.cuisines.join(" ")}
          </div>
          <div className="text-gray-500 font-semibold">{data.areaName}</div>
        </div>
      </div>
    </Link>
  );
}

export default Rcard;
