import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Routes, Route, Link } from 'react-router-dom'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import Login from './components/Login'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const backendUrl = import.meta.env.VITE_BACKEND_URL
export const currency = '₫'

export const normalizeVndPrice = (price) => {
  const num = Number(price || 0)
  return num > 0 && num < 10000 ? num * 1000 : num
}

export const formatPrice = (amount) => {
  const vnd = normalizeVndPrice(amount)
  return `${new Intl.NumberFormat('vi-VN').format(vnd)} ${currency}`
}

const App = () => {

  const [token, setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):'');

  useEffect(() => {
    localStorage.setItem('token', token)
  }, [token])

  return (
    <div id='admin-app' className='bg-gray-50 min-h-screen'>
      <ToastContainer position='top-right' autoClose={2500} />
      {token === ''
        ? <Login setToken={setToken}/>
        :
        <>
          <Navbar setToken={setToken} />
          <hr />
          <div className='flex w-full'>
            <Sidebar />
            <div className='w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base'>
              <Routes>
                <Route
                  path='/'
                  element={
                    <div id='admin-home-overview' className='bg-white border border-gray-200 rounded-lg p-6 sm:p-8 shadow-sm'>
                      <h1 className='text-2xl font-semibold text-gray-800 mb-3'>Chào mừng đến với Hệ thống Quản trị Unikclo</h1>
                      <p className='text-gray-600 text-sm sm:text-base leading-relaxed mb-6'>
                        Tại đây bạn có thể đăng tải các mẫu thiết kế thời trang mới, kiểm soát danh mục sản phẩm đang kinh doanh và cập nhật tiến độ xử lý đơn đặt hàng của khách hàng theo thời gian thực.
                      </p>
                      <div className='flex flex-wrap gap-3'>
                        <Link id='quick-link-add' to='/add' className='bg-black text-white text-sm px-5 py-2.5 rounded hover:bg-gray-800 transition'>
                          + Thêm sản phẩm mới
                        </Link>
                        <Link id='quick-link-list' to='/list' className='border border-gray-300 text-gray-700 text-sm px-5 py-2.5 rounded hover:bg-gray-100 transition'>
                          Xem danh sách sản phẩm
                        </Link>
                        <Link id='quick-link-orders' to='/orders' className='border border-gray-300 text-gray-700 text-sm px-5 py-2.5 rounded hover:bg-gray-100 transition'>
                          Quản lý đơn hàng
                        </Link>
                      </div>
                    </div>
                  }
                />
                <Route path='/add' element={<Add token={token} />} />
                <Route path='/list' element={<List token={token} />} />
                <Route path='/orders' element={<Orders token={token} />} />
              </Routes>
            </div>
          </div>
        </>
      }

    </div>
  )
}

export default App
