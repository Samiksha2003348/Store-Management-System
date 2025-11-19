import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserDashboard.css";

const UserDashboard = () => {
  const [stores, setStores] = useState([]);

  const fetchStores = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get("http://localhost:5000/api/stores/all");
    setStores(res.data);
  } catch (err) {
    console.error("Fetch Error:", err);
  }
};


  useEffect(() => {
    fetchStores();
  }, []);

  const handleRate = async (storeId) => {
    const rating = prompt("Rating (1-5):");
    if (!rating || rating < 1 || rating > 5) return alert("Invalid!");

    try {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("loggedUser"));
      await axios.post(
        "http://localhost:5000/api/ratings",
        { userId: user.id, storeId, rating },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Thanks for Rating!");
      fetchStores();
    } catch {
      alert("Error submitting rating 😞");
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">🏬 All Stores</h1>

      <div className="store-grid-user">
        {stores.map((store) => (
          <div key={store.id} className="user-store-card">
            <h2>{store.name}</h2>

            <p className="rating-text">
              ⭐ {store.avgRating || "No ratings yet"}
            </p>

            <div className="products-box">
              {store.Products?.length > 0 ? (
                store.Products.map((p) => (
                  <p key={p.id} className="product-item">
                    {p.name} — ₹{p.price}
                  </p>
                ))
              ) : (
                <p className="no-products">No products yet.</p>
              )}
            </div>

            <button
              className="rate-btn"
              onClick={() => handleRate(store.id)}
            >
              ⭐ Rate Store
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
