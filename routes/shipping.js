const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');

// Shipping methods (can be stored in DB later)
const shippingMethods = [
  {
    id: 'express',
    name: 'Express Shipping',
    nameAr: 'الشحن السريع',
    carrier: 'DHL Express',
    baseRate: 25,
    estimatedDays: '1-3 Days',
    estimatedDaysAr: '1-3 أيام',
    maxWeight: 5,
    isActive: true
  },
  {
    id: 'standard',
    name: 'Standard Shipping',
    nameAr: 'الشحن العادي',
    carrier: 'Aramex',
    baseRate: 15,
    estimatedDays: '3-7 Days',
    estimatedDaysAr: '3-7 أيام',
    maxWeight: 25,
    isActive: true
  },
  {
    id: 'economy',
    name: 'Economy Shipping',
    nameAr: 'الشحن الاقتصادي',
    carrier: 'Sea Freight',
    baseRate: 8,
    estimatedDays: '7-21 Days',
    estimatedDaysAr: '7-21 يوم',
    maxWeight: 100,
    isActive: true
  },
  {
    id: 'local',
    name: 'Local Delivery (UAE)',
    nameAr: 'التوصيل المحلي (الإمارات)',
    carrier: 'Local Courier',
    baseRate: 5,
    estimatedDays: 'Same Day',
    estimatedDaysAr: 'نفس اليوم',
    maxWeight: 10,
    isActive: true
  }
];

// @route   GET /api/shipping/methods
// @desc    Get all shipping methods
// @access  Public
router.get('/methods', async (req, res) => {
  try {
    const activeMethods = shippingMethods.filter(m => m.isActive);
    res.json({ success: true, methods: activeMethods });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/shipping/calculate
// @desc    Calculate shipping cost
// @access  Public
router.post('/calculate', async (req, res) => {
  try {
    const { methodId, weight, country } = req.body;

    const method = shippingMethods.find(m => m.id === methodId);
    if (!method) {
      return res.status(404).json({ success: false, message: 'Shipping method not found' });
    }

    if (weight > method.maxWeight) {
      return res.status(400).json({ success: false, message: 'Weight exceeds maximum for this method' });
    }

    // Simple calculation - can be more complex
    let cost = method.baseRate;
    if (weight > 1) {
      cost += (weight - 1) * 2; // $2 per extra kg
    }

    // Free shipping threshold
    const freeShippingThreshold = 200;
    const cartTotal = req.body.cartTotal || 0;
    if (cartTotal >= freeShippingThreshold) {
      cost = 0;
    }

    res.json({
      success: true,
      shipping: {
        method: method.name,
        cost,
        estimatedDays: method.estimatedDays,
        freeShipping: cost === 0
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/shipping/zones
// @desc    Get shipping zones
// @access  Public
router.get('/zones', async (req, res) => {
  try {
    const zones = [
      {
        id: 'gcc',
        name: 'GCC Countries',
        nameAr: 'دول مجلس التعاون',
        countries: ['SA', 'AE', 'KW', 'QA', 'BH', 'OM'],
        shippingMethods: ['express', 'standard', 'local']
      },
      {
        id: 'international',
        name: 'International',
        nameAr: 'دولي',
        countries: ['US', 'UK', 'FR', 'DE', 'CA', 'AU'],
        shippingMethods: ['express', 'standard', 'economy']
      }
    ];

    res.json({ success: true, zones });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;