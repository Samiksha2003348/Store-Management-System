import React, { useState, useEffect } from "react";
import axios from "axios";
import { Pencil, Trash2, Check } from "lucide-react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [storeName, setStoreName] = useState("");
  const [ownerId, setOwnerId] = useState("");
  const [ownersList, setOwnersList] = useState([]);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  // Fetch owners
  const fetchOwners = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/owners", {
        headers: { Authorization: token },
      });
      setOwnersList(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Fetch stores
  const fetchStores = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/stores/all"
      );

      // Add edit state to each store
      const updatedStores = res.data.map((store) => ({
        ...store,
        isEditing: false,
        editName: store.name,
      }));

      setStores(updatedStores);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOwners();
    fetchStores();
  }, []);

  // Create Store
  const addStore = async () => {
    if (!storeName || !ownerId) return alert("Please enter store name & select owner");

    try {
      await axios.post(
        "http://localhost:5000/api/stores",
        { name: storeName, ownerId },
        { headers: { Authorization: token } }
      );

      alert("Store Created Successfully!");
      setStoreName("");
      setOwnerId("");
      fetchStores();
    } catch (error) {
      alert("Failed to add store!");
    }
  };

  // Update Store
  const updateStore = async (id, newName, ownerId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/stores/${id}`,
        { name: newName, ownerId },
        { headers: { Authorization: token } }
      );
      fetchStores();
    } catch (error) {
      alert("Update failed!");
    }
  };

  // Delete Store
  const deleteStore = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/stores/${id}`, {
        headers: { Authorization: token },
      });
      fetchStores();
    } catch (error) {
      alert("Delete failed!");
    }
  };

  // Assign Owner
  const assignOwner = async (id, newOwnerId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/stores/assign/${id}`,
        { ownerId: newOwnerId },
        { headers: { Authorization: token } }
      );
      fetchStores();
    } catch {
      alert("Failed to assign owner");
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">⚙ Admin Dashboard</h1>

      {/* Create Store */}
      <div className="form-card">
        <h2>Create Store</h2>
        <input
          type="text"
          placeholder="Store Name"
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
        />

        <select value={ownerId} onChange={(e) => setOwnerId(e.target.value)}>
          <option value="">Select Owner</option>
          {ownersList.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.name} ({owner.email})
            </option>
          ))}
        </select>

        <button className="add-btn" onClick={addStore}>
          Add Store
        </button>
      </div>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search store..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Store Cards */}
      <h2 className="section-title">Stores</h2>
      <div className="store-grid">
        {stores
          .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
          .map((store) => (
            <div key={store.id} className="store-card">

              {/* Store Name */}
              {store.isEditing ? (
                <input
                  type="text"
                  className="store-name"
                  value={store.editName}
                  onChange={(e) => {
                    const updated = stores.map((s) =>
                      s.id === store.id ? { ...s, editName: e.target.value } : s
                    );
                    setStores(updated);
                  }}
                />
              ) : (
                <p className="store-name-text">{store.name}</p>
              )}

              {/* Owner Info */}
              <p className="owner-label">
                Owner:{" "}
                {ownersList.find((o) => o.id === store.ownerId)
                  ? `${ownersList.find((o) => o.id === store.ownerId).name}`
                  : "Not Assigned"}
              </p>

              {/* Assign Owner */}
              <select
                value={store.ownerId || ""}
                onChange={(e) => assignOwner(store.id, Number(e.target.value))}
              >
                <option value="">Assign Owner</option>
                {ownersList.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} ({owner.email})
                  </option>
                ))}
              </select>

              {/* Action Buttons */}
              <div className="btn-row">
                {store.isEditing ? (
                  <button
                    className="save-btn"
                    onClick={() =>
                      updateStore(store.id, store.editName, store.ownerId) ||
                      setStores((prev) =>
                        prev.map((s) =>
                          s.id === store.id
                            ? { ...s, isEditing: false }
                            : s
                        )
                      )
                    }
                  >
                    <Check size={14} /> Save
                  </button>
                ) : (
                  <button
                    className="edit-btn"
                    onClick={() =>
                      setStores((prev) =>
                        prev.map((s) =>
                          s.id === store.id
                            ? { ...s, isEditing: true }
                            : s
                        )
                      )
                    }
                  >
                    <Pencil size={14} /> Edit
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={() => deleteStore(store.id)}
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
