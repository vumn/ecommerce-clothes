import express from 'express'
import {placeOrder, placeOrderMoMo, verifyMoMo, momoIpn, allOrders, userOrders, updateStatus} from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

const orderRouter = express.Router()

// Admin Features
orderRouter.post("/list", adminAuth, allOrders)
orderRouter.post("/status", adminAuth, updateStatus)

// payment features
orderRouter.post("/place", authUser, placeOrder)
orderRouter.post("/momo", authUser, placeOrderMoMo)

// user feature
orderRouter.post("/userorders", authUser, userOrders)

// verify payment & IPN callback
orderRouter.post('/verifyMoMo', authUser, verifyMoMo)
orderRouter.post('/momo-ipn', momoIpn)

export default orderRouter