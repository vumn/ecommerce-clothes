import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import {useSearchParams} from 'react-router-dom'
import axios from 'axios'
import {toast} from 'react-toastify'
const Verify = () => {
    
    const {navigate, token, setCartItems, backendUrl} = useContext(ShopContext)
    const [searchParams, setSearchParams] = useSearchParams()

    const success = searchParams.get('success')
    const orderId = searchParams.get('orderId')
    const verifyPayment = async () => {
        try {
            if (!token) {
                return null
            }
            const response = await axios.post(backendUrl+'/api/order/verifyStripe', {success, orderId}, {headers:{token}})
            if (response.data.success) {
                setCartItems({})
                toast.success('Thanh toán thành công! Đơn hàng của bạn đã được xác nhận.')
                navigate('/orders')
            } 
            else {
                toast.error('Thanh toán không thành công hoặc đã bị hủy.')
                navigate('/cart')
            }
        } catch (error) {
            console.log(error);
            toast.error('Lỗi xác thực thanh toán: ' + error.message)
        }
    }

    useEffect(() => {
        verifyPayment()
    }, [token])
  return (
    <div className='py-20 text-center text-gray-600 text-sm'>
      Đang xác thực giao dịch thanh toán, vui lòng chờ trong giây lát...
    </div>
  )
}

export default Verify
