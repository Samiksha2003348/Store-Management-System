const { Rating } = require("../models");

exports.addRating = async (req, res) => {
  try {
    const { userId, storeId, rating } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be 1-5" });
    }

    const newRating = await Rating.create({
      userId,
      storeId,
      rating: Number(rating),
    });

    res.status(201).json({ message: "Rating added successfully", newRating });
  } catch (error) {
    console.error("Rating Add Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.getStoreRatings = async (req, res) => {
  try {
    const storeId = req.params.storeId;
    const ratings = await Rating.findAll({ where: { storeId } });
    res.json(ratings);
  } catch (error) {
    console.error("Fetch Ratings Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
