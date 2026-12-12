import React, { useContext, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'

const MoMoDemo = () => {
  const [searchParams] = useSearchParams()
  const { navigate, formatPrice } = useContext(ShopContext)

  const orderId = searchParams.get('orderId') || ''
  const amount = Number(searchParams.get('amount') || 0)
  const [secondsLeft, setSecondsLeft] = useState(600)

  useEffect(() => {
    if (!orderId) {
      navigate('/cart')
      return
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [orderId, navigate])

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  const handleConfirmSuccess = () => {
    navigate(`/verify?orderId=${encodeURIComponent(orderId)}&resultCode=0`)
  }

  const handleCancelPayment = () => {
    navigate(`/verify?orderId=${encodeURIComponent(orderId)}&resultCode=1006`)
  }

  return (
    <div id='momo-demo-page' className='py-10 sm:py-14 border-t'>
      <div className='max-w-3xl mx-auto bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden'>
        {/* MoMo Header Bar */}
        <div className='bg-[#A50064] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3'>
          <div className='flex items-center gap-3'>
            <img src={assets.momo_logo} alt='MoMo' className='w-9 h-9 rounded-lg border border-white/30' />
            <div>
              <p className='font-semibold text-base leading-tight'>Cổng thanh toán MoMo</p>
              <p className='text-xs text-pink-100'>Môi trường Demo — Không phát sinh trừ tiền thật</p>
            </div>
          </div>
          <div id='momo-demo-timer' className='bg-white/15 px-3 py-1.5 rounded text-xs font-medium tracking-wider'>
            Hết hạn sau: {minutes}:{seconds}
          </div>
        </div>

        {/* Main Split Content */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8 items-center'>
          {/* Left: Order Summary */}
          <div className='flex flex-col gap-4 text-sm text-gray-700'>
            <p className='text-base font-semibold text-gray-900'>Thông tin đơn hàng</p>

            <div className='border-b pb-3'>
              <p className='text-xs text-gray-400'>Nhà cung cấp</p>
              <p className='font-medium text-gray-800 mt-0.5'>Unikclo Vietnam</p>
            </div>

            <div className='border-b pb-3'>
              <p className='text-xs text-gray-400'>Mã đơn hàng</p>
              <p id='momo-demo-order-id' className='font-mono text-xs sm:text-sm text-gray-800 mt-0.5 break-all'>
                {orderId}
              </p>
            </div>

            <div className='border-b pb-3'>
              <p className='text-xs text-gray-400'>Nội dung chuyển khoản</p>
              <p className='font-medium text-gray-800 mt-0.5'>Thanh toán đơn hàng Unikclo</p>
            </div>

            <div>
              <p className='text-xs text-gray-400'>Số tiền thanh toán</p>
              <p id='momo-demo-amount' className='text-2xl font-bold text-[#A50064] mt-1'>
                {formatPrice(amount)}
              </p>
            </div>
          </div>

          {/* Right: Demo QR Code Card */}
          <div className='flex flex-col items-center justify-center bg-[#FDF2F8] border border-[#F5C2DF] rounded-xl p-6 text-center'>
            <p className='text-sm font-semibold text-[#A50064] mb-3'>Quét mã QR bằng ứng dụng MoMo</p>
            <div className='bg-white p-4 rounded-xl shadow-sm border border-pink-100'>
              {/* Clean SVG Demo QR Code */}
              <svg width='168' height='168' viewBox='0 0 21 21' xmlns='http://www.w3.org/2000/svg' aria-label='Mã QR MoMo Demo'>
                <rect width='21' height='21' fill='#FFFFFF' />
                {/* Top-left finder */}
                <path fill='#1F1F1F' d='M1 1h7v7H1V1zm1 1v5h5V2H2zm1 1h3v3H3V3z' />
                {/* Top-right finder */}
                <path fill='#1F1F1F' d='M13 1h7v7h-7V1zm1 1v5h5V2h-5zm1 1h3v3h-3V3z' />
                {/* Bottom-left finder */}
                <path fill='#1F1F1F' d='M1 13h7v7H1v-7zm1 1v5h5v-5H2zm1 1h3v3H3v-3z' />
                {/* Data modules */}
                <path fill='#1F1F1F' d='M9 1h1v2H9V1zm2 1h1v1h-1V2zM9 4h2v1H9V4zm0 2h1v2H9V6zm2 1h1v1h-1V7zM1 9h2v1H1V9zm3 0h2v1H4V9zm3 0h1v2H7V9zm2 0h3v1H9V9zm4 0h2v1h-2V9zm3 0h2v1h-2V9zm3 0h1v2h-1V9zM2 11h1v1H2v-1zm2 0h2v1H4v-1zm5 0h1v2H9v-2zm2 1h2v1h-2v-1zm3-1h2v2h-2v-2zm3 1h2v1h-2v-1zM9 14h2v1H9v-1zm3 0h1v2h-1v-2zm2 1h2v1h-2v-1zm3-1h2v2h-2v-2zM9 16h1v2H9v-2zm2 1h2v1h-2v-1zm3 0h1v2h-1v-2zm2 1h3v1h-3v-1zM9 19h3v1H9v-1zm4 0h2v1h-2v-1zm3 0h1v1h-1v-1z' />
                {/* Center MoMo badge */}
                <rect x='8.5' y='8.5' width='4' height='4' rx='0.9' fill='#A50064' />
                <circle cx='10.5' cy='10.5' r='0.9' fill='#FFFFFF' />
              </svg>
            </div>
            <p className='text-xs text-gray-500 mt-3 leading-relaxed'>
              Đây là màn hình mô phỏng cổng thanh toán MoMo.<br />
              Nhấn nút bên dưới để mô phỏng kết quả giao dịch.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className='bg-gray-50 border-t border-gray-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-end gap-3'>
          <button
            id='momo-demo-cancel-btn'
            name='momoDemoCancel'
            type='button'
            onClick={handleCancelPayment}
            className='w-full sm:w-auto px-6 py-2.5 text-sm border border-gray-300 bg-white text-gray-700 rounded hover:bg-gray-100 transition'
          >
            Hủy giao dịch
          </button>
          <button
            id='momo-demo-success-btn'
            name='momoDemoSuccess'
            type='button'
            onClick={handleConfirmSuccess}
            className='w-full sm:w-auto px-7 py-2.5 text-sm bg-[#A50064] text-white font-medium rounded hover:bg-[#8A0053] transition'
          >
            Xác nhận thanh toán (Demo)
          </button>
        </div>
      </div>
    </div>
  )
}

export default MoMoDemo

