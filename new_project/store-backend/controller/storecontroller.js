const { Store, User, Product, Rating } = require("../models");

// FULL include: owner + products + ratings
const includeFullStore = [
  { model: User, as: "owner", attributes: ["id", "name", "email"] },
  { model: Product, as: "Products" },
  { model: Rating, as: "Ratings" },
];

// -------------------- Create Store --------------------
exports.createStore = async (req, res) => {
  const { name, ownerId } = req.body;

  if (!name) return res.status(400).json({ message: "Store name is required" });

  try {
    const owner = await User.findByPk(ownerId);
    if (!owner) return res.status(404).json({ message: "Owner not found" });

    const newStore = await Store.create({ name, ownerId });

    const created = await Store.findByPk(newStore.id, {
      include: includeFullStore
    });

    res.status(201).json(created);
  } catch (err) {
    console.error("Create store error:", err);
    res.status(500).json({ message: "Failed to create store" });
  }
};

// -------------------- Get All Stores --------------------

exports.getAllStores = async (req, res) => {
  try {
    const stores = await Store.findAll({
      include: [
        { model: User, as: "owner", attributes: ["id", "name", "email"] },
        { model: Product, as: "Products" },
        { model: Rating, as: "Ratings" }
      ]
    });

    // Add avg rating manually
    const storesWithAvg = stores.map(store => {
      const ratings = store.Ratings || [];
      const avgRating =
        ratings.length > 0
          ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
          : null;

      return { ...store.toJSON(), avgRating };
    });

    res.json(storesWithAvg);
  } catch (err) {
    console.log("Error in getAllStores:", err);
    res.status(500).json({ message: "Failed to fetch stores" });
  }
};


// -------------------- Get My Store (FOR OWNER DASHBOARD) --------------------
exports.getMyStore = async (req, res) => {
  try {
    const stores = await Store.findAll({
      where: { ownerId: req.user.id },
      include: [
        { model: Product, as: "Products" },
        { model: Rating, as: "Ratings" }
      ]
    });

    console.log("STORE FOUND:", stores);

    res.json(stores);

    
  } catch (err) {
    console.log("Get My Store error:", err);
    res.status(500).json({ message: "Failed to fetch your store" });
  }
};

// -------------------- Assign Owner --------------------
exports.assignStoreToOwner = async (req, res) => {
  try {
    const store = await Store.findByPk(req.params.id);
    if (!store) return res.status(404).json({ message: "Store not found" });

    const owner = await User.findByPk(req.body.ownerId);
    if (!owner) return res.status(404).json({ message: "Owner not found" });

    store.ownerId = req.body.ownerId;
    await store.save();

    const updated = await Store.findByPk(store.id, {
      include: includeFullStore,
    });

    res.json({ message: "Owner assigned", store: updated });
  } catch (err) {
    res.status(500).json({ message: "Failed to assign owner" });
  }
};


// -------------------- Update Store --------------------
exports.updateStore = async (req, res) => {
  try {
    const { name, ownerId } = req.body;
    const store = await Store.findByPk(req.params.id);

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    await store.update({
      name,
      ownerId: ownerId || null,
    });

    return res.json({ message: "Store updated successfully", store });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
};


// -------------------- Delete Store --------------------
exports.deleteStore = async (req, res) => {
  const { id } = req.params;

  try {
    const store = await Store.findByPk(id);
    if (!store) return res.status(404).json({ message: "Store not found" });

    await store.destroy();
    return res.json({ message: "Store deleted successfully" });
  } catch (err) {
    console.error("Delete Store error:", err);
    return res.status(500).json({ message: "Failed to delete store" });
  }
};

// -------------------- Get Store by Specific Owner (Admin or Any User) --------------------
exports.getStoreByOwner = async (req, res) => {
  try {
    const { ownerId } = req.params;

    const stores = await Store.findAll({
      where: { ownerId },
      include: [
        { model: User, as: "owner", attributes: ["id", "name", "email"] },
        { model: Product, as: "Products" },
        { model: Rating, as: "Ratings" }
      ]
    });

    res.json(stores);
  } catch (err) {
    console.log("Get Store by Owner error:", err);
    res.status(500).json({ message: "Failed to fetch stores for owner" });
  }
};

