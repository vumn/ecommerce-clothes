import React, { useContext, useState, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import axios from 'axios';
import { toast } from 'react-toastify';

const statusLabels = {
  'Order Placed': 'Đã đặt hàng',
  'Packing': 'Đang đóng gói',
  'Shipped': 'Đang vận chuyển',
  'Out for delivery': 'Đang giao hàng',
  'Delivered': 'Đã giao thành công',
}

const Orders = () => {

  const {backendUrl, token, formatPrice} = useContext(ShopContext);

  const [orderData, setOrderData] = useState([])

  const loadOrderData = async (showToast = false) => {
    try {
      if (!token) {
        return null;
      }

      const response = await axios.post(backendUrl+'/api/order/userorders', {}, {headers:{token}})
      if (response.data.success) {
        let allOrdersItem = []
        response.data.orders.map((order) => {
          order.items.map((item) => {
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            allOrdersItem.push(item)
          })
        })
        setOrderData(allOrdersItem.reverse())
        if (showToast) {
          toast.info('Đã cập nhật trạng thái đơn hàng mới nhất!')
        }
      }
      
    } catch (error) {
      console.log(error);
      toast.error('Không thể tải danh sách đơn hàng: ' + error.message);
    }
  }

  useEffect(() => {
    loadOrderData()
  }, [token])

  return (
    <div id='orders-page' className='border-t pt-16'>
      
      <div className='text-2xl'>
        <Title text1={'ĐƠN HÀNG'} text2={'CỦA TÔI'} />
      </div>

      <div id='orders-list'>
        {orderData.length === 0 ? (
          <p id='orders-empty-message' className='text-gray-500 py-8 text-sm'>Bạn chưa có đơn hàng nào.</p>
        ) : (
          orderData.map((item,index) => (
            <div id={`order-item-${index}`} key={index} className='order-item-row py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
              <div className='flex items-start gap-6 text-sm'>
                <img className={`w-16 sm:w-20 ${item.isDiscontinued ? 'opacity-65 grayscale-[30%]' : ''}`} src={item.image[0]} alt={item.name} />
                <div>
                  <div className='flex flex-wrap items-center gap-2'>
                    <p id={`order-item-name-${index}`} className='sm:text-base font-medium'>{item.name}</p>
                    {item.isDiscontinued && (
                      <span
                        id={`order-item-discontinued-${index}`}
                        className='inline-block text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-300 font-normal'
                      >
                        Đã ngừng kinh doanh
                      </span>
                    )}
                  </div>
                  <div className='flex flex-wrap items-center gap-3 mt-2 text-base text-gray-700'>
                    <p id={`order-item-price-${index}`}>{formatPrice(item.price)}</p>
                    <p id={`order-item-qty-${index}`}>Số lượng: {item.quantity}</p>
                    <p id={`order-item-size-${index}`}>Kích cỡ: {item.size}</p>
                  </div>
                  <p className='mt-1'>
                    Ngày đặt: <span className='text-gray-400'>{new Date(item.date).toLocaleDateString('vi-VN')}</span>
                  </p>
                  <p className='mt-1'>
                    Thanh toán: <span className='text-gray-400'>{item.paymentMethod === 'COD' ? 'Khi nhận hàng (COD)' : item.paymentMethod === 'MoMo' ? 'Chuyển khoản MoMo' : item.paymentMethod}</span>
                  </p>
                </div>
              </div>
              <div className='md:w-1/2 flex justify-between'>
                  <div className='flex items-center gap-2'>
                    <p className='min-w-2 rounded-full h-2 bg-green-500'></p>
                    <p id={`order-status-${index}`} className='text-sm md:text-base'>{statusLabels[item.status] || item.status}</p>
                  </div>
                  <button id={`track-order-btn-${index}`} name={`trackOrder_${index}`} type='button' onClick={() => loadOrderData(true)} className='border px-4 py-2 text-sm font-medium rounded-sm hover:bg-gray-50'>Cập nhật trạng thái</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Orders
