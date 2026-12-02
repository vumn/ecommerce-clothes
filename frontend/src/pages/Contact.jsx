import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'
import { toast } from 'react-toastify'

const Contact = () => {
  return (
    <div id='contact-page'>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'LIÊN HỆ'} text2={'VỚI CHÚNG TÔI'} />
        <p className='w-full sm:w-2/3 mx-auto mt-2 text-sm text-gray-600 leading-relaxed'>
          Chúng tôi luôn sẵn sàng lắng nghe mọi ý kiến đóng góp, hỗ trợ tra cứu đơn hàng hoặc tư vấn phối đồ dành riêng cho bạn. Hãy ghé thăm cửa hàng hoặc liên hệ trực tiếp với Unikclo qua thông tin dưới đây.
        </p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px] object-cover' src={assets.contact_img} alt="Cửa hàng thời trang Unikclo" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-700'>Cửa Hàng Chính</p>
          <p className='text-gray-500 leading-relaxed'>
            Tầng 2, Tòa nhà Unikclo, 123 Phố Lê Lợi<br/>
            Quận Hoàn Kiếm, Thành phố Hà Nội
          </p>
          <p className='text-gray-500 leading-relaxed'>
            Hotline: 0923 902 157<br />
            Email: cskh@unikclo.vn<br />
            Giờ mở cửa: 08:30 – 22:00 (Thứ Hai – Chủ Nhật)
          </p>
          <p className='font-semibold text-xl text-gray-700'>Tuyển Dụng Tại Unikclo</p>
          <p className='text-gray-500 leading-relaxed max-w-md'>
            Gia nhập môi trường làm việc trẻ trung, sáng tạo và cùng chúng tôi kiến tạo những bộ sưu tập thời trang truyền cảm hứng cho hàng triệu khách hàng Việt.
          </p>
          <button
            id='explore-jobs-btn'
            name='exploreJobs'
            type='button'
            onClick={() => toast.info('Hiện các vị trí tuyển dụng mới đang được cập nhật. Bạn có thể gửi CV trước về email tuyendung@Unikclo.vn!')}
            className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'
          >
            Khám Phá Cơ Hội Nghề Nghiệp
          </button>
        </div>
      </div>

      <NewsletterBox />
    </div>
  )
}

export default Contact
