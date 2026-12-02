import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div id='about-page'>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'VỀ'} text2={'CHÚNG TÔI'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px] object-cover' src={assets.about_img} alt="Về thương hiệu thời trang Unikclo" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600 leading-relaxed'>
          <p>
            Được thành lập với niềm đam mê dành cho thời trang ứng dụng, Unikclo ra đời nhằm mang đến trải nghiệm mua sắm trực tuyến hiện đại, tinh gọn và đáng tin cậy cho khách hàng Việt Nam. Chúng tôi tin rằng một bộ trang phục đẹp không chỉ nằm ở kiểu dáng bắt mắt mà còn ở sự thoải mái và tự tin trong từng khoảnh khắc thường ngày.
          </p>
          <p>
            Từ những mẫu áo phông cotton thoáng mát, sơ mi thanh lịch công sở cho đến các thiết kế khoác ngoài ấm áp mùa thu đông, mỗi sản phẩm tại Unikclo đều được tuyển chọn kỹ lưỡng từ chất liệu vải, độ bền màu cho đến phom dáng tôn dáng người mặc.
          </p>
          <b className='text-gray-800'>Sứ Mệnh Của Chúng Tôi</b>
          <p>
            Sứ mệnh của Unikclo là giúp mọi khách hàng định hình phong cách cá nhân một cách dễ dàng với mức chi phí hợp lý nhất — kết hợp hài hòa giữa chất lượng chuẩn mực, xu hướng thời đại và dịch vụ chăm sóc khách hàng tận tâm từ khâu tư vấn chọn size đến khi nhận hàng.
          </p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'VÌ SAO'} text2={'CHỌN CHÚNG TÔI'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 flex-1'>
          <b className='text-gray-800'>Đảm Bảo Chất Lượng:</b>
          <p className='text-gray-600 leading-relaxed'>
            Từng sản phẩm trước khi lên kệ đều trải qua quy trình kiểm định nghiêm ngặt về độ mềm mịn của sợi vải, chuẩn kích cỡ và đường may tỉ mỉ nhằm đảm bảo độ bền lâu dài.
          </p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 flex-1'>
          <b className='text-gray-800'>Mua Sắm Tiện Lợi:</b>
          <p className='text-gray-600 leading-relaxed'>
            Giao diện trực quan, bộ lọc thông minh giúp tìm kiếm nhanh chóng, đặt hàng chỉ trong vài bước cùng chính sách giao hàng tận nơi và thanh toán linh hoạt trên toàn quốc.
          </p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 flex-1'>
          <b className='text-gray-800'>Dịch Vụ Khách Hàng Tận Tâm:</b>
          <p className='text-gray-600 leading-relaxed'>
            Đội ngũ tư vấn viên luôn sẵn sàng hỗ trợ chọn size chuẩn xác, giải đáp mọi thắc mắc 24/7 và cam kết xử lý đổi trả miễn phí nhanh gọn trong vòng 7 ngày.
          </p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default About
