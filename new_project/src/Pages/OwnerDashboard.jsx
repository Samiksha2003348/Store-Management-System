import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./OwnerDashboard.css";

const OwnerDashboard = () => {
  const [store, setStore] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  const token = localStorage.getItem("token");

 const fetchStore = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/stores/my-store", {
      headers: { Authorization: `Bearer ${token}` },
    });

    // Log ratings from backend response
    console.log("STORE RATINGS:", res.data?.Ratings);

    // Prepare products for editing
    const productsWithEdit =
      res.data?.Products?.map(p => ({
        ...p,
        isEditing: false,
        editName: p.name,
        editPrice: p.price
      })) || [];

    // Set state correctly
    setStore({
      ...res.data,
      Products: productsWithEdit
    });

  } catch (err) {
    console.error("Error fetching store:", err);
  }
};


  useEffect(() => {
    if (!user || !token) navigate("/");
    fetchStore();
  }, []);

  // Add Product
  const addProduct = async () => {
    const name = prompt("Product Name:");
    const price = prompt("Price:");
    if (!name || !price) return;

    try {
      await axios.post(
        "http://localhost:5000/api/products/add",
        { name, price, storeId: store.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchStore();
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  const getStoreRatings = async (storeId) => {
  try {
    const res = await axios.get(
      `http://localhost:5000/api/ratings/${storeId}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    // Ensure ratings exist and update store
    setStore(prev => ({
      ...prev,
      Ratings: res.data || []
    }));
  } catch (err) {
    console.error("Error fetching ratings:", err);
  }
};


  const deleteProduct = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/products/delete/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    await fetchStore(); // refresh UI
    await getStoreRatings(store.id); 
  } catch (err) {
    console.error(err);
    alert("Failed to delete product");
  }
};

const updateProduct = async (id, name, price) => {
  try {
    await axios.put(
      `http://localhost:5000/api/products/update/${id}`,
      { name, price },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    await fetchStore(); // refresh UI
    await getStoreRatings(store.id);   // reload rating ⭐
  } catch (err) {
    console.error(err);
    alert("Failed to update product");
  }
};



  if (!store) return <h2 className="loading-text">Fetching your store...</h2>;

  const averageRating =
  store?.Ratings?.length > 0
    ? (
        store.Ratings.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
        store.Ratings.length
      ).toFixed(1)
    : "No Ratings Yet";



  return (
    <div className="page-container">
      <header className="owner-header">
        <h2>{store.name}</h2>
        <span className="rating-header">
          ⭐ {averageRating || "No Ratings Yet"}
        </span>
      </header>

      <div className="owner-box">
        <h3>Products</h3>
        {store.Products && store.Products.length > 0 ? (
          store.Products.map((p) => (
            <div key={p.id} className="product-row">
              {p.isEditing ? (
                <>
                  <input
                    value={p.editName}
                    onChange={(e) =>
                      setStore((prev) => ({
                        ...prev,
                        Products: prev.Products.map(prod =>
                          prod.id === p.id ? { ...prod, editName: e.target.value } : prod
                        ),
                      }))
                    }
                  />
                  <input
                    type="number"
                    value={p.editPrice}
                    onChange={(e) =>
                      setStore((prev) => ({
                        ...prev,
                        Products: prev.Products.map(prod =>
                          prod.id === p.id ? { ...prod, editPrice: e.target.value } : prod
                        ),
                      }))
                    }
                  />
                 <button onClick={() => {
                        updateProduct(p.id, p.editName, p.editPrice);
                                  setStore(prev => ({...prev,
                              Products: prev.Products.map(prod =>
                      prod.id === p.id ? { ...prod, isEditing: false } : prod
                          ),
                        }));
                         }}
                        >
                     Save
                  </button>

                </>
              ) : (
                <>
                  <span>{p.name} — ₹{p.price}</span>
                  <button onClick={() => (p.isEditing = true, setStore({ ...store }))}>Edit</button>
                  <button onClick={() => deleteProduct(p.id)}>Delete</button>
                </>
              )}
            </div>
          ))
        ) : (
          <p>No products yet</p>
        )}
        <button className="add-btn" onClick={addProduct}>+ Add Product</button>
      </div>
    </div>
  );
};

export default OwnerDashboard;
