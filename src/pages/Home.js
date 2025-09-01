import React, { useEffect, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import { fetchRestaurants } from "../services/swiggyAPI";

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRestaurants = async () => {
      const data = await fetchRestaurants();
      setRestaurants(data);
      setFilteredRestaurants(data);
      setLoading(false);
    };

    loadRestaurants();
  }, []);

  const handleSearch = () => {
    const filtered = restaurants.filter((res) =>
      res.info.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredRestaurants(filtered);
  };

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🍔 Swiggy Restaurants</h1>

      <div style={{ margin: "20px" }}>
        <input
          type="text"
          placeholder="Search restaurants..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}
        />
        <button onClick={handleSearch} style={{ padding: "8px 16px" }}>
          Search
        </button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {filteredRestaurants.length > 0 ? (
          filteredRestaurants.map((res) => (
            <RestaurantCard key={res.info.id} {...res.info} />
          ))
        ) : (
          <h3>No restaurants found 😢</h3>
        )}
      </div>
    </div>
  );
};

export default Home;
