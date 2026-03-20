const Inventory = require("../schemas/inventories");

// 1. Get all inventories (join với product)
exports.getAll = async (req, res) => {
  try {
    const inventories = await Inventory.find().populate("product");
    res.status(200).json(inventories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Get inventory by ID (join với product)
exports.getById = async (req, res) => {
  try {
    const inventory = await Inventory.findById(req.params.id).populate(
      "product",
    );
    if (!inventory)
      return res.status(404).json({ message: "Không tìm thấy inventory" });
    res.status(200).json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Add stock: Tăng stock
exports.addStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const inventory = await Inventory.findOneAndUpdate(
      { product: product },
      { $inc: { stock: quantity } }, // $inc giúp tăng giá trị
      { new: true, runValidators: true },
    );
    if (!inventory)
      return res
        .status(404)
        .json({ message: "Không tìm thấy inventory cho product này" });
    res.status(200).json(inventory);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 4. Remove stock: Giảm stock
exports.removeStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    // Kiểm tra số lượng tồn kho trước khi trừ
    const currentInv = await Inventory.findOne({ product: product });
    if (!currentInv)
      return res.status(404).json({ message: "Inventory không tồn tại" });
    if (currentInv.stock < quantity)
      return res.status(400).json({ message: "Stock không đủ để giảm" });

    const inventory = await Inventory.findOneAndUpdate(
      { product: product },
      { $inc: { stock: -quantity } },
      { new: true, runValidators: true },
    );
    res.status(200).json(inventory);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 5. Reservation: Giảm stock và tăng reserved
exports.reservation = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const currentInv = await Inventory.findOne({ product: product });
    if (!currentInv)
      return res.status(404).json({ message: "Inventory không tồn tại" });
    if (currentInv.stock < quantity)
      return res.status(400).json({ message: "Stock không đủ để reserve" });

    const inventory = await Inventory.findOneAndUpdate(
      { product: product },
      { $inc: { stock: -quantity, reserved: quantity } },
      { new: true, runValidators: true },
    );
    res.status(200).json(inventory);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 6. Sold: Giảm reserved và tăng soldCount
exports.sold = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const currentInv = await Inventory.findOne({ product: product });
    if (!currentInv)
      return res.status(404).json({ message: "Inventory không tồn tại" });
    if (currentInv.reserved < quantity)
      return res
        .status(400)
        .json({ message: "Hàng đặt trước không đủ để bán" });

    const inventory = await Inventory.findOneAndUpdate(
      { product: product },
      { $inc: { reserved: -quantity, soldCount: quantity } },
      { new: true, runValidators: true },
    );
    res.status(200).json(inventory);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
