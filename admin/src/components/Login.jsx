import React, { useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const Login = ({setToken}) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const response = await axios.post(backendUrl + '/api/user/admin', {email, password});
      if (response.data.success) {
        setToken(response.data.token);
        toast.success('Đăng nhập trang quản trị thành công!');
      }
      else {
        toast.error(response.data.message || 'Email hoặc mật khẩu quản trị không chính xác.');
      }
      
    } catch (error) {
      console.log(error);
      toast.error('Không thể kết nối máy chủ: ' + error.message);
    }
  }
  return (
    <div id='admin-login-page' className='min-h-screen flex items-center justify-center w-full'>
      <div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md'>
        <h1 id='admin-login-title' className='text-2xl font-bold mb-2'>Trang Quản Trị Unikclo</h1>
        <p className='text-xs text-gray-500 mb-5 leading-relaxed'>
          Đăng nhập bằng tài khoản quản trị viên để quản lý danh mục sản phẩm và xử lý đơn đặt hàng.
        </p>
        <form id='admin-login-form' name='adminLoginForm' onSubmit={onSubmitHandler}>
            <div className='mb-3 min-w-72'>
                <p className='text-sm font-medium text-gray-700 mb-2'>Địa chỉ Email</p>
                <input id='admin-email-input' name='email' onChange={(e) => setEmail(e.target.value)} value={email} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="email" placeholder='admin@unikclo.vn' required/>
            </div>
            <div className='mb-3 min-w-72'>
                <p className='text-sm font-medium text-gray-700 mb-2'>Mật khẩu</p>
                <input id='admin-password-input' name='password' onChange={(e) => setPassword(e.target.value)} value={password} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="password" placeholder='Nhập mật khẩu quản trị' required/>
            </div>
            <button id='admin-login-submit-btn' name='adminLoginSubmit' className='mt-2 w-full py-2 px-4 rounded-md text-white bg-black hover:bg-gray-800 transition' type='submit'>Đăng nhập</button>
        </form>
      </div>
    </div>
  )
}

export default Login
