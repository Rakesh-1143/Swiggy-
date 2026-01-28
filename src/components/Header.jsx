import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="bg-[#ff5200] text-white">
      <div className="max-w-[80%] mx-auto flex justify-between py-8">
        <img
          className="h-14 w-37"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"
          alt=""
        />
        <div className="flex gap-10 items-center text-base font-bold">
          <a href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
          <a href="https://partner.swiggy.com/login#/swiggy">Patner with us</a>
          <a className="border py-3 px-5 rounded-xl" href="">
            Get the App
          </a>
          <a className="py-3 px-10 rounded-2xl bg-black" href="">
            Sign in
          </a>
        </div>
      </div>

      <div className="pt-16 pb-8 relative">
        <img
          className="absolute top-0 left-0 w-60"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
          alt=""
        />
        <img
          className="absolute top-0 right-0 w-60"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
          alt=""
        />
        <div className="max-w-[60%] container mx-auto text-5xl font-bold text-center">
          Order food & groceries. Discover best restaurants.Swiggy it!
        </div>
        <div className="max-w-[60%] container mx-auto flex gap-3 mt-5">
          <input
            className="border border-white w-[40%] py-3 px-5 text-lg bg-white rounded-xl text-black font-bold"
            placeholder="Delhi, India"
          />
          <input
            className="border w-[55%] border-white py-3 px-5 text-lg bg-white rounded-xl text-black font-bold"
            placeholder="Search for restaurant, item or more"
          />
        </div>
      </div>
      <div className="max-w-[80%] mx-auto flex">
        <Link to={"/restrent"}>
          <img
            className="w-90"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"
            alt=""
          />
        </Link>
        <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
          <img
            className="w-90"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"
            alt=""
          />
        </a>
        <a href="https://www.swiggy.com/dineout">
          <img
            className="w-90"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"
            alt=""
          />
        </a>
      </div>
    </div>
  );
}

export default Header;
