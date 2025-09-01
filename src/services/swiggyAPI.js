// src/services/swiggyAPI.js

const SWIGGY_API =
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.5204303&lng=73.8567437&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

// ✅ Safe fetch function
export const fetchRestaurants = async () => {
  try {
    const response = await fetch(SWIGGY_API);

    // Handle non-200 responses
    if (!response.ok) {
      console.warn(`⚠️ API responded with status: ${response.status}`);
      return [];
    }

    const json = await response.json();

    // ✅ Optional chaining + fallback to empty array
    const restaurants =
      json?.data?.cards?.find(
        (card) =>
          card?.card?.card?.gridElements?.infoWithStyle?.restaurants
      )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

    return restaurants;
  } catch (error) {
    console.warn("⚠️ Error fetching restaurants:", error.message);
    return [];
  }
};
