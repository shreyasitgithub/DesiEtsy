const Order = require('../models/Order');

exports.placeOrder = async (req, res) => {
  try {
    const { customer, items, total } = req.body;

    const newOrder = new Order({ customer, items, total });
    await newOrder.save();

    res.status(201).json({ message: 'Order placed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
