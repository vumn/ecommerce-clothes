import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { backendUrl, formatPrice } from '../App'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const Orders = ({ token }) => {

  const [orders, setOrders] = useState([])

  const fetchAllOrders = async (showToast = false) => {
    if (!token) {
      return null;
    }
    try {
      const response = await axios.post(backendUrl + '/api/order/list', {}, { headers: { token } })
      if (response.data.success) {
        setOrders(response.data.orders.reverse())
        if (showToast) {
          toast.info('Đã cập nhật danh sách đơn hàng mới nhất!')
        }
      }
      else {
        toast.error(response.data.message || 'Không thể tải danh sách đơn hàng.')
      }

    } catch (error) {
      toast.error('Lỗi tải danh sách đơn hàng: ' + error.message)
    }
  }

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(backendUrl + "/api/order/status", {orderId, status:event.target.value}, {headers: {token}})
      if (response.data.success) {
        toast.success('Đã cập nhật trạng thái đơn hàng thành công!')
        await fetchAllOrders()
      } else {
        toast.error(response.data.message || 'Cập nhật trạng thái không thành công.')
      }
    } catch (error) {
      console.log(error);
      toast.error('Lỗi cập nhật trạng thái: ' + error.message)
    }
  }

  useEffect(() => {
    fetchAllOrders()
  }, [token])

  return (
    <div id='admin-orders-page'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4'>
        <div>
          <h2 className='text-xl font-semibold text-gray-800'>Quản Lý Đơn Hàng</h2>
          <p className='text-sm text-gray-500 mt-1'>
            Theo dõi thông tin người nhận, phương thức thanh toán và cập nhật tiến độ giao hàng ({orders.length} đơn hàng).
          </p>
        </div>
        <button
          id='refresh-orders-btn'
          name='refreshOrders'
          type='button'
          onClick={() => fetchAllOrders(true)}
          className='border border-gray-300 bg-white px-4 py-2 text-sm rounded hover:bg-gray-100 transition self-start sm:self-auto'
        >
          Làm mới đơn hàng
        </button>
      </div>

      <div id='admin-orders-list'>
        {orders.length === 0 ? (
          <p id='admin-orders-empty' className='text-gray-500 py-8 text-sm text-center'>
            Hiện chưa có đơn đặt hàng nào.
          </p>
        ) : (
          orders.map((order) => (
            <div id={`admin-order-row-${order._id}`} className='grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 bg-white p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700' key={order._id}>
              <img className='w-12' src={assets.parcel_icon} alt="Đơn hàng" />
              <div>
                <div>
                  {order.items.map((item, idx) => {
                    const isLast = idx === order.items.length - 1;
                    return (
                      <p className='py-0.5 flex flex-wrap items-center gap-1.5' key={idx}>
                        <span>
                          {item.name} x {item.quantity} <span>({item.size})</span>{isLast ? '' : ','}
                        </span>
                        {item.isDiscontinued && (
                          <span className='inline-block text-[11px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200'>
                            Đã ngừng kinh doanh
                          </span>
                        )}
                      </p>
                    )
                  })}
                </div>
                <p id={`admin-order-customer-${order._id}`} className='mt-3 mb-2 font-medium'>{order.address.fName + " " + order.address.lName}</p>
                <div>
                  <p>{order.address.street + ","}</p>
                  <p>{order.address.city + ", " + order.address.state}</p>
                </div>
                <p id={`admin-order-phone-${order._id}`}>SĐT: {order.address.phone}</p>
              </div>
              <div>
                <p className='text-sm sm:text-[15px]'>Số mặt hàng: {order.items.length}</p>
                <p className='mt-3'>Phương thức: {order.paymentMethod === 'COD' ? 'COD' : order.paymentMethod === 'MoMo' ? 'Chuyển khoản MoMo' : order.paymentMethod}</p>
                <p>Thanh toán: {order.payment ? 'Đã thanh toán' : 'Chờ thanh toán'}</p>
                <p>Ngày đặt: {new Date(order.date).toLocaleDateString('vi-VN')}</p>
              </div>
              <p id={`admin-order-amount-${order._id}`} className='text-sm sm:text-[15px] font-medium'>{formatPrice(order.amount)}</p>
              <select
                id={`order-status-select-${order._id}`}
                name={`orderStatus_${order._id}`}
                onChange={(event) => statusHandler(event, order._id)}
                value={order.status}
                className='p-2 font-semibold'
              >
                <option value="Order Placed">Đã đặt hàng</option>
                <option value="Packing">Đang đóng gói</option>
                <option value="Shipped">Đang vận chuyển</option>
                <option value="Out for delivery">Đang giao hàng</option>
                <option value="Delivered">Đã giao thành công</option>
              </select>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Orders
