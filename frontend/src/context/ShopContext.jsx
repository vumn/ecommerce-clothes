import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import { toast } from "react-toastify";
// import { useState } from "react";
import {useNavigate} from 'react-router-dom'

export const ShopContext = createContext();

const ShopContextProvider = (props) => {

    const currency = '₫';
    const delivery_fee = 30000;
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState('');
    const navigate = useNavigate();

    const normalizeVndPrice = (price) => {
        const num = Number(price || 0);
        return num > 0 && num < 10000 ? num * 1000 : num;
    }

    const formatPrice = (amount) => {
        const vnd = normalizeVndPrice(amount);
        return `${new Intl.NumberFormat('vi-VN').format(vnd)} ${currency}`;
    }

    const clearInvalidSession = () => {
        localStorage.removeItem('token');
        setToken('');
    }

    const addToCart = async (itemId, size) => {
        if (!size) {
            toast.warning('Vui lòng chọn kích cỡ sản phẩm trước khi thêm vào giỏ hàng!');
            return;
        }

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            // Increase the amount if exist
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            // If not exist in cart, put item in cart
            else {
                cartData[itemId][size] = 1;
            }
        }
        else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);

        if (token) {
            try {
                const res = await axios.post(backendUrl + '/api/cart/add', {itemId, size}, {headers: {token}});
                if (res.data && res.data.invalidToken) {
                    clearInvalidSession();
                    toast.warning('Phiên đăng nhập cũ không còn hợp lệ, vui lòng đăng nhập lại để đồng bộ giỏ hàng.');
                    return;
                }
                if (res.data && res.data.success === false) {
                    toast.error(res.data.message || 'Không thể thêm sản phẩm vào giỏ hàng.');
                    return;
                }
                toast.success('Đã thêm sản phẩm vào giỏ hàng!');
            } catch (error) {
                console.log(error);
                toast.error('Không thể đồng bộ giỏ hàng: ' + error.message);
            }
        } else {
            toast.success('Đã thêm sản phẩm vào giỏ hàng!');
        }
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            let itemInfo = products.find((product) => product._id === items);
            if (!itemInfo) continue;
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalAmount += itemInfo.price * cartItems[items][item];

                    }
                }
                catch (error) {
                    console.error(error);
                    
                }
            }
        }
        return totalAmount;
    }

    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            if (products.length > 0 && !products.some((product) => product._id === items)) {
                continue;
            }
            for (const item in cartItems[items]) {
                try {
                    // If user already choose product and size
                    if (cartItems[items][item] > 0) {
                        totalCount += cartItems[items][item];
                    }
                } catch (error) {
                    console.error("Something went wrong", error);
                    
                }
            }
        }
        return totalCount;
    }

    const updateQuantity = async (itemId, size, quantity) => {
        let cartData = structuredClone(cartItems);

        cartData[itemId][size] = quantity;

        setCartItems(cartData);

        if (token) {
            try {
                const res = await axios.post(backendUrl + '/api/cart/update', {itemId, size, quantity}, {headers: {token}});
                if (res.data && res.data.invalidToken) {
                    clearInvalidSession();
                    toast.warning('Phiên đăng nhập cũ không còn hợp lệ, vui lòng đăng nhập lại.');
                    return;
                }
                if (res.data && res.data.success === false) {
                    toast.error(res.data.message || 'Không thể cập nhật giỏ hàng.');
                    return;
                }
                if (quantity === 0) {
                    toast.info('Đã xóa sản phẩm khỏi giỏ hàng.');
                } else {
                    toast.success('Đã cập nhật số lượng sản phẩm.');
                }
            } catch (error) {
                console.log(error);
                toast.error('Không thể đồng bộ giỏ hàng: ' + error.message);
            }
        } else {
            if (quantity === 0) {
                toast.info('Đã xóa sản phẩm khỏi giỏ hàng.');
            } else {
                toast.success('Đã cập nhật số lượng sản phẩm.');
            }
        }
    }

    const getProductsData = async () => {
        try {
            const res = await axios.get(backendUrl + '/api/product/list')
            // console.log(res.data.products);
            if (res.data.success) {
                const normalizedProducts = res.data.products.map((product) => ({
                    ...product,
                    price: normalizeVndPrice(product.price),
                }));
                setProducts(normalizedProducts)
            }
            else {
                toast.error(res.data.message)
            }
            
        } catch (error) {
            console.error(error)
            toast.error(error.message)
        }
    }

    const getUserCart = async(token) => {
        try {
            const response = await axios.post(backendUrl + '/api/cart/get', {}, {headers: {token}});
            if (response.data.success) {
                setCartItems(response.data.cartData);
            } else if (response.data.invalidToken) {
                clearInvalidSession();
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getProductsData();
    }, [])

    useEffect(() => {
        if (!token && localStorage.getItem('token')) {
            setToken(localStorage.getItem('token'));
            getUserCart(localStorage.getItem('token'));
        }
    }, [])
    const value = {
        products, currency, delivery_fee, formatPrice,
        search, setSearch, showSearch, setShowSearch,
        cartItems, addToCart, setCartItems,
        getCartCount,  updateQuantity,
        getCartAmount, navigate, backendUrl,
        setToken, token
    }
    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;