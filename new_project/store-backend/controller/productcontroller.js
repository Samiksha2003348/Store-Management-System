const { Store, Product } = require('../models');

exports.addProduct = async (req, res) => {
  try {
    const { storeId, name, price } = req.body;

    if (!storeId || !name || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create product in DB
    await Product.create({
      storeId,
      name,
      price
    });

    // Return updated store + products
    const updatedStore = await Store.findOne({
      where: { id: storeId },
      include: [Product]
    });

    res.json(updatedStore);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};


// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { name, price } = req.body;

    await Product.update({ name, price }, { where: { id: productId } });

    const updatedProduct = await Product.findByPk(productId);
    res.json(updatedProduct);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    await Product.destroy({ where: { id: productId } });

    res.json({ message: "Product deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

