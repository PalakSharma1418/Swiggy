import React from 'react';
import { Link } from 'react-router-dom';

function RestaurantCard({ restaurant }) {
  console.log(restaurant, "rest");

  return (
    <Link to={`/restaurant/${restaurant.info.id}`}>
      <div className='m-2 w-60 cursor-pointer hover:scale-105 transition-transform duration-200'>
        <img
          className='w-60 h-40 rounded-2xl object-cover'
          src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${restaurant.info.cloudinaryImageId}`}
          alt={restaurant.info.name}
        />
        <div className='ml-2 mt-2'>
          <h1 className='font-bold text-lg'>{restaurant.info.name}</h1>
          <div className='flex items-center text-sm text-gray-200'>
            <span className='font-semibold'>{restaurant.info.avgRating}⭐</span>
            <span className='font-semibold mx-2'>•</span>
            <span>{restaurant.info.sla.slaString}</span>
          </div>
          <p className='text-gray-400 text-sm'>{restaurant.info.cuisines.join(', ')}</p>
          <p className='text-gray-400 text-sm'>{restaurant.info.locality}</p>
        </div>
      </div>
    </Link>
  );
}

export default RestaurantCard;
