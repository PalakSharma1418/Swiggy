// import React from 'react'
// import { useParams } from 'react-router-dom'

// function RestaurantDetails() {
//     let {id} = useParams();
//     console.log(id,"id");
//   return (
//     <div>RestaurantDetails</div>
//   )
// }

// export default RestaurantDetails
// //https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=27.49870&lng=77.66690&restaurantId=663733&catalog_qa=undefined&query=Pizza&submitAction=ENTER
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function RestaurantDetails() {
  const { id } = useParams();
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    const API = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=27.49870&lng=77.66690&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`;

    async function fetchData() {
      try {
        const res = await axios.get(API);

        // ✅ Navigate safely through Swiggy JSON structure
        const cards = res.data?.data?.cards || [];
        const groupedCard = cards.find((c) => c.groupedCard)?.groupedCard;
        const regularCards = groupedCard?.cardGroupMap?.REGULAR?.cards || [];

        // ✅ Extract all itemCards from "Recommended" or any other section
        let items = [];
        for (const card of regularCards) {
          const itemCards = card?.card?.card?.itemCards;
          if (itemCards && Array.isArray(itemCards)) {
            itemCards.forEach((i) => {
              if (i.card?.info) items.push(i.card.info);
            });
          }
        }

        setMenuItems(items);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    }

    fetchData();
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Restaurant ID: {id}</h2>
      <h3>Recommended Items</h3>

      {menuItems.length === 0 ? (
        <p>Loading menu...</p>
      ) : (
        <ul>
          {menuItems.map((item) => (
            <li
              key={item.id}
              style={{
                border: "1px solid gray",
                margin: "10px 0",
                padding: "10px",
                borderRadius: "8px",
                listStyle: "none",
              }}
            >
              <h4>{item.name}</h4>
              {item.imageId && (
                <img
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/${item.imageId}`}
                  alt={item.name}
                  width="150"
                  height="100"
                />
              )}
              <p>Category: {item.category}</p>
              <p>Price: ₹{item.price / 100}</p>
              <p>Type: {item.isVeg ? "Veg 🌱" : "Non-Veg 🍗"}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RestaurantDetails;
