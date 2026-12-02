import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>

      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        
        <div>
            <img className='mb-5 w-32' src={assets.logo} alt="Unikclo" />
            <p className='w-full md:w-2/3 text-gray-600 leading-relaxed'>
                Unikclo là thương hiệu thời trang ứng dụng hiện đại tại Việt Nam, mang đến các thiết kế tinh tế, chất liệu tuyển chọn và trải nghiệm mua sắm trực tuyến đáng tin cậy cho mọi gia đình.
            </p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>VỀ UNIKCLO</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Trang chủ</li>
                <li>Về chúng tôi</li>
                <li>Chính sách giao hàng</li>
                <li>Chính sách bảo mật</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>LIÊN HỆ</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>0923 902 157</li>
                <li>cskh@unikclo.vn</li>
            </ul>
        </div>

      </div>
      <div>
            <hr />
            <p className='py-5 text-sm text-center'>Bản quyền © 2026 Unikclo Vietnam - Bảo lưu mọi quyền.</p>
        </div>
    
    </div>
  )
}

export default Footer
