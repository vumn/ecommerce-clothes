import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';

const CartTotal = () => {

    const {formatPrice, getCartAmount, delivery_fee} = useContext(ShopContext);

  return (
    <div id='cart-total-box' className='w-full'>
      <div className='text-2xl'>
        <Title text1={'TỔNG'} text2={'GIỎ HÀNG'} />
      </div>
      
      <div className='flex flex-col gap-2 mt-2 text-sm'>
        <div className='flex justify-between'>
            <p>Tạm tính</p>
            <p id='cart-subtotal'>{formatPrice(getCartAmount())}</p>
        </div>
        <hr />
        <div className='flex justify-between'>
            <p>Phí vận chuyển</p>
            <p id='cart-shipping-fee'>{formatPrice(delivery_fee)}</p>
        </div>
        <hr />
        <div className='flex justify-between'>
            <b>Tổng cộng</b>
            <b id='cart-total'>{formatPrice(getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee)}</b>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
