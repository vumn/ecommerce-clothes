import mongoose from "mongoose";
import User from "../models/User.js";
import Product from "../models/Product.js";

// add product to user cart
const addToCart = async (req, res) => {
    try {
        
        const {userId, itemId, size} = req.body;

        if (!mongoose.Types.ObjectId.isValid(itemId)) {
            return res.json({ success: false, message: "Sản phẩm không hợp lệ" });
        }

        const product = await Product.findOne({ _id: itemId, isDeleted: { $ne: true } }, { _id: 1 });
        if (!product) {
            return res.json({ success: false, message: "Sản phẩm này đã ngừng kinh doanh" });
        }
        
        const userData = await User.findById(userId);

        let cartData = await userData.cartData;

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;
            }
        }
        else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;

        }
        await User.findByIdAndUpdate(userId, {cartData});

        res.json({success: true, message: "Added to Cart"});
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
    }
}

// update user cart 
const updateCart = async (req, res) => {
    try {
        const {userId, itemId, size, quantity} = req.body;
        const userData = await User.findById(userId);

        let cartData = await userData.cartData;

        if (!cartData[itemId]) {
            cartData[itemId] = {};
        }

        if (quantity <= 0) {
            delete cartData[itemId][size];
            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId];
            }
        } else {
            cartData[itemId][size] = quantity;
        }

        await User.findByIdAndUpdate(userId, {cartData});
        res.json({success: true, message: "Cart updated"});

    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
    }
}

// get user cart data
const getUserCart = async (req, res) => {
    try {
        const {userId} = req.body;
        const userData = await User.findById(userId);

        let cartData = (await userData.cartData) || {};
        const itemIds = Object.keys(cartData);

        if (itemIds.length > 0) {
            const validIds = itemIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
            const activeProducts = validIds.length > 0
                ? await Product.find(
                    { _id: { $in: validIds }, isDeleted: { $ne: true } },
                    { _id: 1 }
                ).lean()
                : [];
            const activeIdSet = new Set(activeProducts.map((p) => String(p._id)));

            let hasStaleItem = false;
            const cleanedCart = {};
            for (const id of itemIds) {
                if (activeIdSet.has(id)) {
                    cleanedCart[id] = cartData[id];
                } else {
                    hasStaleItem = true;
                }
            }

            if (hasStaleItem) {
                cartData = cleanedCart;
                await User.findByIdAndUpdate(userId, { cartData });
            }
        }

        res.json({success:true, cartData});

    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
    }
}

export {addToCart, updateCart, getUserCart}