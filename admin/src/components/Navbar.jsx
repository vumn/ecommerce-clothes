import React from 'react'
import {assets} from '../assets/assets'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Navbar = ({setToken}) => {
  const handleLogout = () => {
    setToken('')
    toast.info('Đã đăng xuất khỏi trang quản trị.')
  }

  return (
    <div id='admin-navbar' className='flex items-center py-2 px-[4%] justify-between'>
      <Link id='admin-logo-link' to='/'>
        <img id='admin-logo' className='w-[max(10%,80px)]' src={assets.logo} alt="Unikclo Admin" />
      </Link>
      <button id='admin-logout-btn' name='adminLogout' type='button' onClick={handleLogout} className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm hover:bg-gray-700 transition'>
        Đăng xuất
      </button>
    </div>
  )
}

export default Navbar
