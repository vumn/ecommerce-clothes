import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
  return (
    <div id='admin-sidebar' className='w-[18%] min-h-screen border-r-2'>
      <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
        <NavLink id='sidebar-add-link' className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to='/add'>
            <img className='w-5 h-5' src={assets.add_icon} alt="Thêm sản phẩm" />
            <p className='hidden md:block'>Thêm sản phẩm</p>
        </NavLink>

        <NavLink id='sidebar-list-link' className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to='/list'>
            <img className='w-5 h-5' src={assets.order_icon} alt="Danh sách sản phẩm" />
            <p className='hidden md:block'>Danh sách sản phẩm</p>
        </NavLink>

        <NavLink id='sidebar-orders-link' className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to='/orders'>
            <img className='w-5 h-5' src={assets.order_icon} alt="Đơn hàng" />
            <p className='hidden md:block'>Quản lý đơn hàng</p>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
