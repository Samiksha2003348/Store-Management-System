const express = require("express");
const router = express.Router();
const {
  createStore,
  getStoreByOwner,
  getAllStores,
  getMyStore,
  assignStoreToOwner,
  updateStore,
  deleteStore,
} = require("../controller/storecontroller");

const authMiddleware = require("../middleware/authmiddleware");
const isAdmin = require("../middleware/isAdmin");

// ✅ PUBLIC ROUTE — must be FIRST
router.get("/all", getAllStores);

// ✅ ADMIN ROUTES
router.post("/", authMiddleware, isAdmin, createStore);
router.put("/:id", authMiddleware, isAdmin, updateStore);
router.delete("/:id", authMiddleware, isAdmin, deleteStore);
router.put("/assign/:id", authMiddleware, isAdmin, assignStoreToOwner);

// ✅ OWNER ROUTES
router.get("/my-store", authMiddleware, getMyStore);
router.get("/owner/:ownerId", authMiddleware, getStoreByOwner);

module.exports = router;
