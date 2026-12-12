import React, { useContext, useEffect, useRef } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const Verify = () => {
    
    const {navigate, token, setCartItems, backendUrl} = useContext(ShopContext)
    const [searchParams] = useSearchParams()
    const hasVerified = useRef(false)

    const orderId = searchParams.get('orderId')
    const resultCode = searchParams.get('resultCode')

    const verifyPayment = async () => {
        try {
            if (!token || hasVerified.current) {
                return
            }
            if (!orderId) {
                navigate('/cart')
                return
            }
            hasVerified.current = true

            const response = await axios.post(
                backendUrl + '/api/order/verifyMoMo',
                { orderId, resultCode },
                { headers: { token } }
            )
            if (response.data.success) {
                setCartItems({})
                toast.success('Thanh toán MoMo thành công! Đơn hàng của bạn đã được xác nhận.')
                navigate('/orders')
            } 
            else {
                toast.error(response.data.message || 'Thanh toán MoMo không thành công hoặc đã bị hủy.')
                navigate('/cart')
            }
        } catch (error) {
            console.log(error);
            toast.error('Lỗi xác thực thanh toán MoMo: ' + error.message)
            navigate('/cart')
        }
    }

    useEffect(() => {
        verifyPayment()
    }, [token])

  return (
    <div id='verify-payment-page' className='py-20 text-center text-gray-600 text-sm'>
      Đang xác thực giao dịch thanh toán MoMo, vui lòng chờ trong giây lát...
    </div>
  )
}

export default Verify
