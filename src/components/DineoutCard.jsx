import React from "react";

function DineoutCard({ value }) {
  let tablebook =
    value?.info?.vendorOffer?.offerHighlights?.[0]?.logoCtx?.text ?? "";
  // console.log(value?.info?.offerInfoV3?.vendorOffer)
  const { title, subtitle, subtext } =
    value?.info?.offerInfoV3?.vendorOffer ?? {};
  // console.log(title, subtitle, subtext);
  const offer = value?.info?.customerOffer?.infos?.[0]?.description ?? "";

  return (
    <div className="border border-gray-300 shadow-lg shadow-gray-300 rounded-2xl">
      <div className="relative">
        <img
          className="min-w-80 h-60 object-cover rounded-2xl"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/" +
            value.info.mediaFiles[0].url
          }
          alt=""
        />

        <p className="absolute bottom-2 left-3 text-white font-bold text-xl">
          {value.info.name}
        </p>
        <p className="absolute bottom-2 right-2 text-white font-bold text-xl flex items-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="12" fill="#16a34a" />
            <path
              d="M12 2.5L14.9 8.3L21.2 9.2L16.6 13.7L17.7 20L12 16.9L6.3 20L7.4 13.7L2.8 9.2L9.1 8.3L12 2.5Z"
              fill="white"
            />
          </svg>
          <span className="ml-1">{value.info.rating.value}</span>
        </p>
      </div>
      <div className="flex justify-between px-2 mt-2">
        <span>{value.info.cuisines.join(",")}</span>
        <span>{value.info.costForTwo}</span>
      </div>
      <div className="flex justify-between px-2 mt-1">
        <span>{value.info.locationInfo.formattedAddress}</span>
        <span>{value.info.locationInfo.distanceString}</span>
      </div>
      {tablebook && (
        <div className={`px-2 `}>
          <span className="border-none bg-gray-300 px-2 text-gray-700 rounded-2xl flex items-center w-35">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="2" y="2" width="20" height="20" rx="4" fill="#888e97" />

              <path
                d="M7 12.5L10.5 16L17 9"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{tablebook}</span>
          </span>
        </div>
      )}
      {title && (
        <div className="flex justify-between text-sm rounded-2xl px-2 text-white font-bold mx-2 mt-2 py-1 bg-green-400">
          <p>{`${title ?? ""} ${subtitle ?? ""}`}</p>
          <p>{subtext ?? ""}</p>
        </div>
      )}
      {offer && (
        <div className="flex justify-between text-sm rounded-lg px-3 text-green-500 font-bold mx-2 mt-2 py-1 bg-green-200">
          <p>{offer}</p>
        </div>
      )}
    </div>
  );
}

export default DineoutCard;
