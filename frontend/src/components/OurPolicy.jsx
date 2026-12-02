import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700'>
      <div>
        <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt="Đổi hàng dễ dàng" />
        <p className='font-semibold'>Chính Sách Đổi Hàng Dễ Dàng</p>
        <p className='text-gray-400'>Hỗ trợ đổi size và mẫu mã nhanh chóng, thuận tiện trên toàn quốc</p>
      </div>

      <div>
        <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt="Đổi trả 7 ngày" />
        <p className='font-semibold'>Đổi Trả Miễn Phí Trong 7 Ngày</p>
        <p className='text-gray-400'>An tâm mua sắm với chính sách hoàn trả miễn phí trong vòng 7 ngày</p>
      </div>

      <div>
        <img src={assets.support_img} className='w-12 m-auto mb-5' alt="Hỗ trợ khách hàng 24/7" />
        <p className='font-semibold'>Hỗ Trợ Khách Hàng Tận Tâm</p>
        <p className='text-gray-400'>Đội ngũ tư vấn viên sẵn sàng hỗ trợ bạn 24/7 qua hotline và email</p>
      </div>
    </div>
  )
}

export default OurPolicy 
