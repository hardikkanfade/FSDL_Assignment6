const express = require('express');
const Order = require('../models/order');
const FoodItem = require('../models/foodItem');
const router = express.Router();

// POST to place an order
router.post('/', async (req, res) => {
  const { items, customerName, customerPhone } = req.body;

  try {
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Cart cannot be empty' });
    }

    let totalAmount = 0;
    const orderItems = [];

    // Loop through requested items to calculate server-side robust pricing
    for (const item of items) {
      const foodItem = await FoodItem.findById(item.foodItemId);
      if (!foodItem) {
        return res.status(404).json({ error: `Food item not found` });
      }
      
      const quantity = item.quantity || 1;
      totalAmount += (foodItem.price * quantity);
      
      orderItems.push({
        foodItem: foodItem._id,
        quantity: quantity
      });
    }

    // Calculate Estimated Delivery Time
    const latestOrder = await Order.findOne({ status: { $in: ['pending', 'accepted'] } })
      .sort({ estimatedDeliveryTime: -1 });

    let eta = new Date();
    if (latestOrder && latestOrder.estimatedDeliveryTime && latestOrder.estimatedDeliveryTime > eta) {
      // Add 15 minutes to the latest order's ETA
      eta = new Date(latestOrder.estimatedDeliveryTime.getTime() + 15 * 60000);
    } else {
      // Base ETA is 30 minutes from now
      eta = new Date(eta.getTime() + 30 * 60000);
    }

    const newOrder = new Order({ 
      items: orderItems, 
      totalAmount: totalAmount, 
      customerName, 
      customerPhone,
      estimatedDeliveryTime: eta
    });
    
    await newOrder.save();
    res.status(201).json({ message: 'Order placed successfully', orderId: newOrder._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// GET all orders (Admin only)
router.get('/', async (req, res) => {
  try {
    // Populate the nested foodItem reference inside the items array
    const orders = await Order.find().populate('items.foodItem').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve orders' });
  }
});

// GET an order by ID (for tracking)
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.foodItem');
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve order' });
  }
});

// PUT to accept an order
router.put('/:id/accept', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'accepted' },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ message: 'Order accepted successfully', order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to accept order' });
  }
});

// PUT to complete an order
router.put('/:id/complete', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'completed', actualDeliveryTime: new Date() },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ message: 'Order completed successfully', order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to complete order' });
  }
});

module.exports = router;
