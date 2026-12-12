import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {

  const [method, setMethod] = useState('cod'); // 'cod' | 'momo'
  const [submitting, setSubmitting] = useState(false);
  const {navigate, backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products} = useContext(ShopContext);
  const [formData, setFormData] = useState({
    fName:"",
    lName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    phone:"",
  })

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value

    setFormData(data => ({...data,[name]:value}))
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    if (submitting) return
    try {
      if (!token) {
        toast.warning('Vui lòng đăng nhập để tiến hành đặt hàng!')
        navigate('/login')
        return
      }

      let orderItems = []

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === items))
            if (itemInfo) {
              itemInfo.size = item
              itemInfo.quantity = cartItems[items][item]
              orderItems.push(itemInfo)
            }
          }
        }
      }

      if (orderItems.length === 0) {
        toast.warning('Giỏ hàng của bạn đang trống!')
        return
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      }

      setSubmitting(true)

      switch(method) {
        // api call for COD
        case 'cod': {
          const response = await axios.post(backendUrl+'/api/order/place', orderData, {headers:{token}})
          
          if (response.data.success) {
            setCartItems({})
            toast.success('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Unikclo.')
            navigate('/orders')
          }
          else {
            toast.error(response.data.message || 'Đặt hàng không thành công.')
          }
          break;
        }
        case 'momo': {
          const responseMoMo = await axios.post(backendUrl+'/api/order/momo', orderData, {headers:{token}})
          if (responseMoMo.data.success && responseMoMo.data.payUrl) {
            toast.info('Đang chuyển hướng đến cổng thanh toán MoMo...')
            window.location.replace(responseMoMo.data.payUrl)
          }
          else {
            toast.error(responseMoMo.data.message || 'Không thể khởi tạo thanh toán MoMo.')
          }
          break;
        }
        default: break;
      }
      
    } catch (error) {
      console.log(error);
      toast.error('Lỗi khi đặt hàng: ' + error.message);
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form id='place-order-form' name='placeOrderForm' onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      {/* Left side */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>

        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'THÔNG TIN'} text2={'GIAO HÀNG'} />
        </div>
        <div className='flex gap-3'>
          <input id='delivery-first-name' required onChange={onChangeHandler} name="fName" value={formData.fName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Họ' type="text" />
          <input id='delivery-last-name' required onChange={onChangeHandler} name="lName" value={formData.lName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Tên' type="text" />
        </div>
        <input id='delivery-email' required onChange={onChangeHandler} name="email" value={formData.email} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Địa chỉ email' type="email" />
        <input id='delivery-street' required onChange={onChangeHandler} name="street" value={formData.street} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Số nhà, tên đường, phường / xã' type="text" />
        <div className='flex gap-3'>
          <input id='delivery-city' required onChange={onChangeHandler} name="city" value={formData.city} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Quận / Huyện' type="text" />
          <input id='delivery-state' required onChange={onChangeHandler} name="state" value={formData.state} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Tỉnh / Thành phố' type="text" />
        </div>
        <input id='delivery-phone' required onChange={onChangeHandler} name="phone" value={formData.phone} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Số điện thoại nhận hàng' type="tel" />
      </div>
      
      {/* Right side */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <Title text1={'PHƯƠNG THỨC'} text2={'THANH TOÁN'} />
          {/* Payment Method Selection */}
          <div id='payment-methods' className='flex gap-3 flex-col lg:flex-row'>
            <div
              id='payment-method-momo'
              onClick={() => setMethod('momo')}
              className={`flex items-center gap-3 border p-2.5 px-4 cursor-pointer transition ${method === 'momo' ? 'border-[#A50064] bg-[#A50064]/5' : ''}`}
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'momo' ? 'bg-[#A50064] border-[#A50064]' : ''}`}></p>
              <img className='h-6 w-6' src={assets.momo_logo} alt="MoMo" />
              <p className='text-gray-700 text-sm font-medium whitespace-nowrap'>CHUYỂN KHOẢN QUA MOMO</p>
            </div>
            <div
              id='payment-method-cod'
              onClick={() => setMethod('cod')}
              className={`flex items-center gap-3 border p-2.5 px-4 cursor-pointer transition ${method === 'cod' ? 'border-green-500 bg-green-50/40' : ''}`}
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-500 border-green-500' : ''}`}></p>
              <p className='text-gray-700 text-sm font-medium whitespace-nowrap'>THANH TOÁN KHI NHẬN HÀNG (COD)</p>
            </div>
          </div>
          <div className='w-full text-end mt-8'>
            <button
              id='place-order-submit-btn'
              name='placeOrderSubmit'
              type='submit'
              disabled={submitting}
              className='bg-black text-white px-16 py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed'
            >
              {submitting ? 'ĐANG XỬ LÝ...' : 'ĐẶT HÀNG'}
            </button>
          </div>
        </div>
      </div>
      
    </form>
  )
}

export default PlaceOrder
