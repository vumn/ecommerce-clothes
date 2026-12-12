import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
import { toast } from 'react-toastify';

const Cart = () => {

  const {cartItems, products, formatPrice, updateQuantity, navigate} = useContext(ShopContext);
  
  const  [cartData, setCartData] = useState([]);
  
  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        if (!products.some((product) => product._id === items)) continue;
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item]
            })
          }
        }
      }
      setCartData(tempData);  
    }

        
  }, [cartItems, products])

  return (
    <div id='cart-page' className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'GIỎ HÀNG'} text2={'CỦA BẠN'} />
      </div>

      <div id='cart-items-list'>
        {cartData.length === 0 ? (
          <p id='cart-empty-message' className='text-gray-500 py-8 text-sm'>Giỏ hàng của bạn hiện đang trống.</p>
        ) : (
          cartData.map((item) => {
            const productData = products.find((product) => product._id === item._id);
            if (!productData) return null;
            return (
              <div id={`cart-item-${item._id}-${item.size}`} key={`${item._id}-${item.size}`} className='cart-item-row py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center'>
                <div className='flex items-start gap-6'>
                  <img src={productData.image[0]} className='w-16 sm:w-20' alt={productData.name} />
                  <div>
                    <p id={`cart-item-name-${item._id}-${item.size}`} className='text-sm sm:text-lg font-medium'>{productData.name}</p>
                    <div className='flex items-center gap-5 mt-2'>
                      <p id={`cart-item-price-${item._id}-${item.size}`}>{formatPrice(productData.price)}</p>
                      <p id={`cart-item-size-${item._id}-${item.size}`} className='px-2 sm:px-3 sm:py-1 border bg-slate-50'>{item.size}</p>
                    </div>
                  </div>
                </div>
                <input id={`cart-qty-${item._id}-${item.size}`} name={`quantity_${item._id}_${item.size}`} onChange={(e) => e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id, item.size, Number(e.target.value))} className='cart-qty-input border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1' type="number" min={1} defaultValue={item.quantity} />
                <img id={`cart-remove-${item._id}-${item.size}`} onClick={() => updateQuantity(item._id, item.size, 0)} className='cart-remove-btn w-4 mr-4 sm:w-5 cursor-pointer' src={assets.bin_icon} alt="Xóa sản phẩm" />
              </div>
            )
          })
        )}
      </div>

      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal />
          <div className='w-full text-end'>
            <button
              id='proceed-to-checkout-btn'
              name='proceedToCheckout'
              type='button'
              onClick={() => {
                if (cartData.length === 0) {
                  toast.warning('Giỏ hàng của bạn đang trống, vui lòng thêm sản phẩm trước khi thanh toán!');
                  return;
                }
                navigate('/place-order');
              }}
              className='bg-black text-white text-sm my-8 px-8 py-3'
            >
              TIẾN HÀNH THANH TOÁN
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
