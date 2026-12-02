// import React from 'react'
import {assets} from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';

const Navbar = () => {
    
    const [visible, setVisible] = useState(false);
    
    const {setShowSearch, getCartCount, navigate, token, setToken, setCartItems} = useContext(ShopContext);

    const logout = () => {
        navigate('/login')
        localStorage.removeItem('token')
        setToken('')
        setCartItems({})
        toast.info('Đã đăng xuất khỏi tài khoản.')
    }

    return (
    <div id='navbar' className='flex items-center justify-between py-5 font-medium'>
        <Link id='nav-logo' to='/'><img src={assets.logo} className='w-36' alt='Unikclo' /></Link>
    
        <ul id='nav-menu' className='hidden sm:flex gap-5 text-sm text-gray-700'>
            <NavLink id='nav-home' to='/' className='flex flex-col items-center gap-1'>
                <p>TRANG CHỦ</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink id='nav-collection' to='/collection' className='flex flex-col items-center gap-1'>
                <p>BỘ SƯU TẬP</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink id='nav-about' to='/about' className='flex flex-col items-center gap-1'>
                <p>VỀ CHÚNG TÔI</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink id='nav-contact' to='/contact' className='flex flex-col items-center gap-1'>
                <p>LIÊN HỆ</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
        </ul>

        <div className='flex items-center gap-6'>
            <img id='nav-search-btn' onClick={()=>{setShowSearch(true); navigate('/collection')}} src={assets.search_icon} className='w-5 cursor-pointer' alt="Tìm kiếm" />
            <div id='nav-profile-menu' className='group relative'>
                
                <img id='nav-profile-btn' onClick={() => token ? null : navigate('/login')} className='w-5 cursor-pointer' src={assets.profile_icon} alt="Tài khoản" />
                {/* Dropdown Menu */}
                {token && 
                <div id='nav-profile-dropdown' className='group-hover:block hidden absolute dropdown-menu right-0 pt-4 z-20'>
                    <div className='flex flex-col gap-2 w-40 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                        <p id='nav-my-profile-btn' onClick={() => toast.info('Tính năng hồ sơ cá nhân đang được cập nhật!')} className='cursor-pointer hover:text-black'>Hồ sơ của tôi</p>
                        <p id='nav-orders-btn' onClick={()=> navigate('/orders')} className='cursor-pointer hover:text-black'>Đơn hàng</p>
                        <p id='nav-logout-btn' onClick={logout} className='cursor-pointer hover:text-black'>Đăng xuất</p>
                    </div>
                </div>}
            </div>
            <Link id='nav-cart-link' to='/cart' className='relative'>
                <img src={assets.cart_icon} className='w-5 min-w-5' alt="Giỏ hàng"/>
                <p id='nav-cart-count' className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>
                    {getCartCount()}
                </p>
            </Link>
            <img id='nav-mobile-menu-btn' onClick={(()=>setVisible(true))} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="Menu" />
        </div>

        {/* Sidebar menu for smaller screen */} 

        <div id='mobile-sidebar' className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all z-30 ${visible ? 'w-full':'w-0'}`}>
            <div className='flex flex-col text-gray-600'>
                <div id='mobile-menu-back-btn' onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                    <img className='h-4 rotate-180 cursor-pointer' src={assets.dropdown_icon} alt="" />
                    <p>Quay lại</p>
                </div>
                <NavLink id='mobile-nav-home' onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/'>TRANG CHỦ</NavLink>
                <NavLink id='mobile-nav-collection' onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/collection'>BỘ SƯU TẬP</NavLink>
                <NavLink id='mobile-nav-about' onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/about'>VỀ CHÚNG TÔI</NavLink>
                <NavLink id='mobile-nav-contact' onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/contact'>LIÊN HỆ</NavLink>
            </div>
        </div>
    </div>
  )
}

export default Navbar
