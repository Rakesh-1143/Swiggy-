import React, { useEffect, useState } from "react";
import axios from "axios";
import Rcard from "./Rcard";
import Shimmer from "./Shimmer";

function Restrent() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await axios.get(
          "https://cors-anywhere.herokuapp.com/https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        );
        const cards = response?.data?.data?.cards || [];
        let restaurants = [];
        for (let card of cards) {
          const list =
            card?.card?.card?.gridElements?.infoWithStyle?.restaurants;
          if (list) {
            restaurants = list;
            break;
          }
        }

        setData(restaurants);
      } catch (error) {
        console.error("Error fetching restaurants:", error);
      }
    };

    fetchRestaurants();
  }, []);
  if (data.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="max-w-[80%] mx-auto">
      <div className="font-bold text-2xl mb-4">
        Restaurants with Online food delivery in Delhi
      </div>

      <div className="grid grid-cols-4 gap-2">
        {data.map((card) => (
          <Rcard key={card.info.id} data={card.info} />
        ))}
      </div>
    </div>
  );
}

export default Restrent;
