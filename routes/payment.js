const express = require('express');
const router = express.Router();
const axios = require('axios');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const { auth } = require('../middleware/auth');

const MYFATOORAH_BASE_URL = process.env.MYFATOORAH_BASE_URL || 'https://api.myfatoorah.com';
const MYFATOORAH_API_KEY = process.env.MYFATOORAH_API_KEY;

// @route   POST /api/payment/initiate
// @desc    Initiate payment with MyFatoorah
// @access  Private
router.post('/initiate', auth, async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId).populate('user');
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // MyFatoorah payment request
    const paymentData = {
      NotificationOption: 'LNK',
      CustomerName: `${order.user.firstName} ${order.user.lastName}`,
      CustomerEmail: order.user.email,
      CustomerMobile: order.user.phone || '',
      InvoiceValue: order.total,
      DisplayCurrencyIso: order.currency,
      CallBackUrl: `${process.env.FRONTEND_URL}/payment/success`,
      ErrorUrl: `${process.env.FRONTEND_URL}/payment/failed`,
      Language: 'en',
      InvoiceItems: order.items.map(item => ({
        ItemName: item.product.toString(),
        Quantity: item.quantity,
        UnitPrice: item.price
      }))
    };

    // For testing without real API key
    if (!MYFATOORAH_API_KEY || process.env.MYFATOORAH_TEST_MODE === 'true') {
      // Simulate payment
      const payment = new Payment({
        order: orderId,
        user: req.user._id,
        amount: order.total,
        currency: order.currency,
        method: 'myfatoorah',
        status: 'pending',
        paymentUrl: 'https://example.com/payment-test'
      });
      await payment.save();

      return res.json({
        success: true,
        message: 'Test payment initiated',
        paymentUrl: 'https://example.com/payment-test',
        paymentId: payment._id
      });
    }

    // Real MyFatoorah API call
    const response = await axios.post(
      `${MYFATOORAH_BASE_URL}/v2/InitiatePayment`,
      paymentData,
      {
        headers: {
          'Authorization': `Bearer ${MYFATOORAH_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const payment = new Payment({
      order: orderId,
      user: req.user._id,
      amount: order.total,
      currency: order.currency,
      method: 'myfatoorah',
      status: 'pending',
      paymentUrl: response.data.Data.PaymentURL,
      paymentData: response.data
    });
    await payment.save();

    res.json({
      success: true,
      paymentUrl: response.data.Data.PaymentURL,
      paymentId: payment._id
    });
  } catch (error) {
    console.error('Payment initiate error:', error);
    res.status(500).json({ success: false, message: 'Payment initiation failed' });
  }
});

// @route   POST /api/payment/callback
// @desc    MyFatoorah payment callback
// @access  Public
router.post('/callback', async (req, res) => {
  try {
    const { paymentId, status } = req.body;

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    if (status === 'success') {
      payment.status = 'completed';
      await payment.save();

      // Update order status
      await Order.findByIdAndUpdate(payment.order, {
        paymentStatus: 'paid',
        status: 'processing'
      });
    } else {
      payment.status = 'failed';
      await payment.save();
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Callback processing failed' });
  }
});

// @route   GET /api/payment/status/:paymentId
// @desc    Check payment status
// @access  Private
router.get('/status/:paymentId', auth, async (req, res) => {
  try {
    const payment = await Payment.findOne({
      _id: req.params.paymentId,
      user: req.user._id
    });

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;