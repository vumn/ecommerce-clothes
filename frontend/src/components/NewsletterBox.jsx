import { useState } from 'react'
import { toast } from 'react-toastify'

const NewsletterBox = () => {

    const [email, setEmail] = useState('')

    const onSubmitHandler = (event) => {
        event.preventDefault();
        toast.success('Đăng ký nhận tin thành công! Mã ưu đãi 20% đã được gửi tới email của bạn.');
        setEmail('');
    }

  return (
    <div id='newsletter-section' className='text-center'>
      <p className='text-2xl font-medium text-gray-800'>Đăng ký nhận tin & nhận ngay ưu đãi 20%</p>
      <p className='text-gray-400 mt-3 max-w-2xl mx-auto text-sm sm:text-base'>
        Trở thành người đầu tiên cập nhật các bộ sưu tập mới ra mắt, xu hướng phối đồ nổi bật và những chương trình khuyến mãi độc quyền từ Unikclo.
      </p>
      <div>
        <form id='newsletter-form' name='newsletterForm' className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' onSubmit={onSubmitHandler}>
            <input id='newsletter-email-input' name='newsletterEmail' value={email} onChange={(e) => setEmail(e.target.value)} className='w-full sm:flex-1 outline-none text-sm py-2' type="email" placeholder='Nhập địa chỉ email của bạn' required/>
            <button id='newsletter-submit-btn' name='newsletterSubmit' className='bg-black text-white text-xs px-10 py-4 whitespace-nowrap' type='submit'>ĐĂNG KÝ</button>
        </form>
      </div>
    </div>
  )
}

export default NewsletterBox 