
import crypto from 'crypto'
import mongoose from 'mongoose'
import Order from '../models/Order.js'
import User from '../models/User.js'
import Product from '../models/Product.js'

const MOMO_CREATE_ENDPOINT = process.env.MOMO_API_ENDPOINT || 'https://test-payment.momo.vn/v2/gateway/api/create'
const MOMO_QUERY_ENDPOINT = process.env.MOMO_QUERY_ENDPOINT || 'https://test-payment.momo.vn/v2/gateway/api/query'

const getMoMoConfig = () => {
    const partnerCode = process.env.MOMO_PARTNER_CODE?.trim()
    const accessKey = process.env.MOMO_ACCESS_KEY?.trim()
    const secretKey = process.env.MOMO_SECRET_KEY?.trim()
    const forceDemo = process.env.MOMO_DEMO_MODE === 'true'
    const isDemo = forceDemo || !partnerCode || !accessKey || !secretKey
    return { partnerCode, accessKey, secretKey, isDemo }
}

const createHmacSha256 = (rawSignature, secretKey) => {
    return crypto.createHmac('sha256', secretKey).update(rawSignature).digest('hex')
}

// Helper: kiểm tra xem danh sách sản phẩm đặt hàng có sản phẩm nào đã ngừng kinh doanh không
const findDiscontinuedItemNames = async (items = []) => {
    const validIds = items
        .map((item) => item && item._id ? String(item._id) : null)
        .filter((id) => id && mongoose.Types.ObjectId.isValid(id));

    const activeProducts = validIds.length > 0
        ? await Product.find({ _id: { $in: validIds }, isDeleted: { $ne: true } }, { _id: 1 }).lean()
        : [];
    const activeIdSet = new Set(activeProducts.map((p) => String(p._id)));

    return items
        .filter((item) => !item || !item._id || !activeIdSet.has(String(item._id)))
        .map((item) => item?.name || 'Sản phẩm');
}

// Helper: gắn cờ isDiscontinued cho từng item trong đơn hàng mà không thay đổi lịch sử lưu trong DB
const attachProductAvailability = async (orders = []) => {
    const validIds = new Set();
    for (const order of orders) {
        for (const item of order.items || []) {
            if (item && item._id && mongoose.Types.ObjectId.isValid(String(item._id))) {
                validIds.add(String(item._id));
            }
        }
    }

    const activeProducts = validIds.size > 0
        ? await Product.find(
            { _id: { $in: Array.from(validIds) }, isDeleted: { $ne: true } },
            { _id: 1 }
        ).lean()
        : [];
    const activeIdSet = new Set(activeProducts.map((p) => String(p._id)));

    return orders.map((order) => {
        const orderObj = typeof order.toObject === 'function' ? order.toObject() : { ...order };
        orderObj.items = (orderObj.items || []).map((item) => ({
            ...item,
            isDiscontinued: !item || !item._id || !activeIdSet.has(String(item._id))
        }));
        return orderObj;
    });
}

// Placing orders using COD Method
const placeOrder = async (req, res) => {
    try {
        const {userId, items, amount, address} = req.body;

        const discontinuedNames = await findDiscontinuedItemNames(items);
        if (discontinuedNames.length > 0) {
            return res.json({
                success: false,
                message: `Sản phẩm "${discontinuedNames[0]}" đã ngừng kinh doanh, vui lòng cập nhật lại giỏ hàng!`
            });
        }

        const orderData = {
            userId, 
            items,
            address,
            amount,
            paymentMethod:"COD",
            payment:false,
            date: Date.now()
        }

        const newOrder = new Order(orderData)
        await newOrder.save()

        await User.findByIdAndUpdate(userId, {cartData: {}})

        res.json({success: true, message:"Order Placed"})

    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
        
    }
}

// Placing orders using MoMo Sandbox Payment Gateway v2
const placeOrderMoMo = async (req, res) => {
    let createdOrderId = null;
    try {
        const {userId, items, amount, address} = req.body;
        const origin = req.headers.origin || process.env.FRONTEND_URL || 'http://localhost:5173';

        const discontinuedNames = await findDiscontinuedItemNames(items);
        if (discontinuedNames.length > 0) {
            return res.json({
                success: false,
                message: `Sản phẩm "${discontinuedNames[0]}" đã ngừng kinh doanh, vui lòng cập nhật lại giỏ hàng!`
            });
        }

        const { partnerCode, accessKey, secretKey, isDemo } = getMoMoConfig();

        const momoAmount = Math.round(Number(amount));
        if (!Number.isFinite(momoAmount) || momoAmount < 1000) {
            return res.json({
                success: false,
                message: "Số tiền thanh toán MoMo không hợp lệ (tối thiểu 1.000 ₫)."
            });
        }

        const orderData = {
            userId,
            items,
            address,
            amount: momoAmount,
            paymentMethod: "MoMo",
            payment: false,
            date: Date.now()
        }
        const newOrder = new Order(orderData)
        await newOrder.save()
        createdOrderId = newOrder._id

        const momoOrderId = String(newOrder._id)

        // Chế độ Demo MoMo (mặc định khi chưa cấu hình khóa MoMo thật hoặc MOMO_DEMO_MODE=true)
        if (isDemo) {
            const payUrl = `${origin}/momo-demo?orderId=${encodeURIComponent(momoOrderId)}&amount=${encodeURIComponent(momoAmount)}`
            return res.json({
                success: true,
                demo: true,
                payUrl,
                orderId: momoOrderId
            })
        }
        const requestId = `${momoOrderId}_${Date.now()}`
        const orderInfo = `Thanh toan don hang Unikclo #${momoOrderId}`
        const redirectUrl = `${origin}/verify`
        const ipnUrl = process.env.MOMO_IPN_URL?.trim() || `${req.protocol}://${req.get('host')}/api/order/momo-ipn`
        const requestType = 'captureWallet'
        const extraData = ''
        const amountStr = String(momoAmount)

        // Thứ tự key bắt buộc theo chuẩn bảng chữ cái a-z của MoMo v2
        const rawSignature =
            `accessKey=${accessKey}` +
            `&amount=${amountStr}` +
            `&extraData=${extraData}` +
            `&ipnUrl=${ipnUrl}` +
            `&orderId=${momoOrderId}` +
            `&orderInfo=${orderInfo}` +
            `&partnerCode=${partnerCode}` +
            `&redirectUrl=${redirectUrl}` +
            `&requestId=${requestId}` +
            `&requestType=${requestType}`

        const signature = createHmacSha256(rawSignature, secretKey)

        const payload = {
            partnerCode,
            partnerName: "Unikclo",
            storeId: "UnikcloStore",
            requestId,
            amount: momoAmount,
            orderId: momoOrderId,
            orderInfo,
            redirectUrl,
            ipnUrl,
            lang: 'vi',
            extraData,
            requestType,
            signature
        }

        const momoRes = await fetch(MOMO_CREATE_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        const momoData = await momoRes.json()

        if (momoData.resultCode === 0 && momoData.payUrl) {
            return res.json({
                success: true,
                payUrl: momoData.payUrl,
                orderId: momoOrderId
            })
        }

        // Xóa đơn tạm nếu tạo link MoMo thất bại
        await Order.findByIdAndDelete(createdOrderId)
        return res.json({
            success: false,
            message: momoData.message || "Không thể khởi tạo giao dịch MoMo."
        })

    } catch (error) {
        if (createdOrderId) {
            await Order.findByIdAndDelete(createdOrderId).catch(() => {})
        }
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

// Verify MoMo payment after redirect using MoMo Query API
const verifyMoMo = async (req, res) => {
    const { orderId, resultCode, userId } = req.body;
    try {
        if (!orderId || !mongoose.Types.ObjectId.isValid(String(orderId))) {
            return res.json({ success: false, message: "Mã đơn hàng không hợp lệ." });
        }

        const order = await Order.findById(orderId);
        if (!order) {
            return res.json({ success: false, message: "Không tìm thấy đơn hàng." });
        }
        if (String(order.userId) !== String(userId)) {
            return res.json({ success: false, message: "Bạn không có quyền xác thực đơn hàng này." });
        }

        // Nếu đơn đã được IPN xác nhận trước đó
        if (order.payment === true) {
            await User.findByIdAndUpdate(userId, { cartData: {} });
            return res.json({ success: true, message: "Thanh toán MoMo thành công!" });
        }

        const { partnerCode, accessKey, secretKey, isDemo } = getMoMoConfig();

        // Chế độ Demo MoMo: xác thực trực tiếp kết quả giả lập từ trang /momo-demo
        if (isDemo) {
            if (String(resultCode) === '0') {
                await Order.findByIdAndUpdate(orderId, { payment: true });
                await User.findByIdAndUpdate(userId, { cartData: {} });
                return res.json({ success: true, message: "Thanh toán MoMo thành công!" });
            }
            await Order.findByIdAndDelete(orderId);
            return res.json({
                success: false,
                message: "Giao dịch thanh toán MoMo đã bị hủy."
            });
        }

        // Truy vấn trực tiếp MoMo Query API để xác thực kết quả thực tế (tránh giả mạo URL)
        const requestId = `VERIFY_${orderId}_${Date.now()}`;
        const rawSignature =
            `accessKey=${accessKey}` +
            `&orderId=${orderId}` +
            `&partnerCode=${partnerCode}` +
            `&requestId=${requestId}`;
        const signature = createHmacSha256(rawSignature, secretKey);

        const queryRes = await fetch(MOMO_QUERY_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                partnerCode,
                requestId,
                orderId: String(orderId),
                lang: 'vi',
                signature
            })
        });
        const queryData = await queryRes.json();

        if (queryData.resultCode === 0) {
            await Order.findByIdAndUpdate(orderId, { payment: true });
            await User.findByIdAndUpdate(userId, { cartData: {} });
            return res.json({ success: true, message: "Thanh toán MoMo thành công!" });
        }

        // Nếu người dùng hủy hoặc thanh toán thất bại -> xóa đơn chờ thanh toán
        if (String(resultCode) !== '0' || (queryData.resultCode !== undefined && queryData.resultCode !== 1000 && queryData.resultCode !== 7000)) {
            await Order.findByIdAndDelete(orderId);
        }

        return res.json({
            success: false,
            message: queryData.message || "Thanh toán MoMo không thành công hoặc đã bị hủy."
        });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

// MoMo IPN Callback (Server-to-Server notification)
const momoIpn = async (req, res) => {
    try {
        const {
            partnerCode,
            orderId,
            requestId,
            amount,
            orderInfo,
            orderType,
            transId,
            resultCode,
            message,
            payType,
            responseTime,
            extraData = '',
            signature
        } = req.body || {};

        const { accessKey, secretKey } = getMoMoConfig();
        if (!accessKey || !secretKey || !orderId) {
            return res.status(204).end();
        }

        const rawSignature =
            `accessKey=${accessKey}` +
            `&amount=${amount}` +
            `&extraData=${extraData}` +
            `&message=${message}` +
            `&orderId=${orderId}` +
            `&orderInfo=${orderInfo}` +
            `&orderType=${orderType}` +
            `&partnerCode=${partnerCode}` +
            `&payType=${payType}` +
            `&requestId=${requestId}` +
            `&responseTime=${responseTime}` +
            `&resultCode=${resultCode}` +
            `&transId=${transId}`;

        const expectedSignature = createHmacSha256(rawSignature, secretKey);
        if (signature !== expectedSignature) {
            return res.status(400).json({ message: 'Invalid signature' });
        }

        if (Number(resultCode) === 0 && mongoose.Types.ObjectId.isValid(String(orderId))) {
            const order = await Order.findByIdAndUpdate(orderId, { payment: true }, { new: true });
            if (order && order.userId) {
                await User.findByIdAndUpdate(order.userId, { cartData: {} });
            }
        }

        return res.status(204).end();
    } catch (error) {
        console.log('Error in momoIpn:', error);
        return res.status(500).end();
    }
}

// All Orders data for Admin Panel
const allOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
        const enrichedOrders = await attachProductAvailability(orders)
        res.json({success:true, orders: enrichedOrders})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
} 

// User Order Data for frontend
const userOrders = async (req, res) => {
    try {
        const {userId} = req.body;

        const orders = await Order.find({ userId })
        const enrichedOrders = await attachProductAvailability(orders)
        res.json({success:true, orders: enrichedOrders})
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message})
    }
} 

// update order status from admin panel
const updateStatus = async (req, res) => {
    try {
        const {orderId, status} = req.body;
        await Order.findByIdAndUpdate(orderId, {status})
        res.json({success: true, message:"Status Updated"})
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
} 

export {placeOrder, placeOrderMoMo, verifyMoMo, momoIpn, allOrders, userOrders, updateStatus}