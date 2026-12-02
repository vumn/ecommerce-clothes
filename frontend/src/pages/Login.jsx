import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const [currentState, setCurrentState] = useState('Login'); 
  const {token, setToken, navigate, backendUrl} = useContext(ShopContext)

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', {name, email, password})
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
          toast.success('Đăng ký tài khoản thành công!')
        }
        else {
          toast.error(response.data.message || 'Đăng ký không thành công.')
        }
      }
      else {
        const response = await axios.post(backendUrl + '/api/user/login', {email, password})
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
          toast.success('Đăng nhập thành công!')
        }
        else {
          toast.error(response.data.message || 'Sai email hoặc mật khẩu.')
        }
        
      }
    } catch (error) {
      console.log(error);
      toast.error('Không thể kết nối máy chủ: ' + error.message)
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <form id='auth-form' name='authForm' onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p id='auth-form-title' className='text-3xl'>{currentState === 'Login' ? 'Đăng Nhập' : 'Đăng Ký'}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>
      {currentState === 'Login' ? '' : <input id='auth-name-input' name='name' onChange={(e) => setName(e.target.value)} value={name} type="text" className='w-full px-3 py-2 border border-gray-800' placeholder='Họ và tên' required/>}
      <input id='auth-email-input' name='email' onChange={(e) => setEmail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border border-gray-800' placeholder='Địa chỉ email' required />
      <input id='auth-password-input' name='password' onChange={(e) => setPassword(e.target.value)} value={password} type="password" className='w-full px-3 py-2 border border-gray-800' placeholder='Mật khẩu' required/>
      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p
          id='forgot-password-link'
          onClick={() => toast.info('Vui lòng liên hệ CSKH qua email cskh@unikclo.vn để được hỗ trợ đặt lại mật khẩu.')}
          className='cursor-pointer hover:underline'
        >
          Quên mật khẩu?
        </p>
        {
          currentState === 'Login' ? 
          <p id='toggle-auth-mode-btn' onClick={() => setCurrentState('Sign Up')} className='cursor-pointer hover:underline'>Tạo tài khoản mới</p> :
          <p id='toggle-auth-mode-btn' onClick={() => setCurrentState('Login')} className='cursor-pointer hover:underline'>Đăng nhập tại đây</p>
        }
      </div>
      <button id='auth-submit-btn' name='authSubmit' type='submit' className='bg-black text-white font-light px-8 py-2 mt-4'>
        {currentState === 'Login' ? 'Đăng nhập' : 'Đăng ký'}
      </button>
    </form>
  )
}

export default Login
