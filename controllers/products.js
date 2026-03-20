const Product = require("../schemas/products");
const Inventory = require("../schemas/inventories"); // Import thêm model Inventory

// ... các hàm khác ...

exports.createProduct = async (req, res) => {
  try {
    // Code hiện tại của bạn để tạo Product
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();

    // THÊM ĐOẠN NÀY: Tự động tạo Inventory tương ứng
    await Inventory.create({
      product: savedProduct._id,
      stock: 0,
      reserved: 0,
      soldCount: 0,
    });

    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
