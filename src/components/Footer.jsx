import React from "react";

function Footer() {
  return (
    <div className="mt-20 bg-gray-100  foot">
      <div className="max-w-[70%] mx-auto">
        <div className="pt-10 pb-5 flex gap-10 cont">
          <div className="w-[25%]">
            <img
              src={
                "https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg"
              }
              alt=""
            />
            <p className="text-gray-500 mt-2 font-medium">
              @ 2025 swiggy Limited
            </p>
          </div>
          <div className="w-[18%]  flex flex-col gap-3">
            <span className="text-black/80 font-medium text-xl">Company</span>
            <div className="flex flex-col gap-3 font-medium text-gray-500">
              <span>About Us</span>
              <span>Swiggy Corporate</span>
              <span>Carrers</span>
              <span>Team</span>
              <span>Swiggy One</span>
              <span>Swiggy Instamart</span>
              <span>Swiggy Dineout</span>
              <span>minis</span>
              <span>Pyng</span>
            </div>
          </div>

          <div className="w-[18%] flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <span className="text-black/80 font-medium text-xl">
                Contact Us
              </span>
              <div className="flex flex-col gap-3 font-medium text-gray-500">
                <span>Help & support</span>
                <span>Patner with us</span>
                <span>Ride With Us</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-black/80 font-medium text-xl">Legal</span>
              <div className="flex flex-col gap-3 font-medium text-gray-500">
                <span>Terms & conditions</span>
                <span>Cookie Policy</span>
                <span>Privacy Policy</span>
              </div>
            </div>
          </div>

          <div className="w-[18%] flex flex-col gap-3">
            <span className="text-black/80 font-medium text-xl">
              Avaliable in
            </span>
            <div className="flex flex-col gap-3 font-medium text-gray-500">
              <span>Bangloor</span>
              <span>Gurgaon</span>
              <span>Hydrebad</span>
              <span>Delhi</span>
              <span>Mumbai</span>
              <span>Pune</span>
            </div>
          </div>

          <div className="w-[18%] flex flex-col justify-between last">
            <div className="flex flex-col gap-3">
              <span className="text-black/80 font-medium text-xl">
                Life at Swiggy
              </span>
              <div className="flex flex-col gap-3 font-medium text-gray-500">
                <span> Explore with Swiggy</span>
                <span> Swiggy News</span>
                <span> Snackables</span>
              </div>
            </div>
            <div className="flex-start">
              <span className="text-black/80 font-medium text-xl">
                Social links
              </span>
            </div>
          </div>
        </div>
      </div>
      <hr className="w-[90%] mx-auto text-gray-500" />
      <div className="flex justify-between items-center w-[80%] mx-auto py-15">
        <div className="text-2xl font-bold text-black/70">For better experiance, download the Swiggy app now</div>
        <div className="flex gap-4">
          <div>
            <img
              src={
                "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv"
              }
              alt=""
            />
          </div>
          <div>
            <img
              src={
                "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"
              }
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
