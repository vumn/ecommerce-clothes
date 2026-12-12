import React, { useEffect, useState } from 'react'
import { backendUrl, formatPrice } from '../App'
import { toast } from 'react-toastify'
import axios from 'axios'

const categoryLabels = {
  Men: 'Nam',
  Women: 'Nữ',
  Kids: 'Trẻ em',
}

const List = ({token}) => {

  const [list, setList] = useState([])

  const fetchList = async (showToast = false) => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list')
      if (response.data.success) {
        setList(response.data.products)
        if (showToast) {
          toast.info('Đã làm mới danh sách sản phẩm!')
        }
      }
      else {
        toast.error(response.data.message || 'Không thể tải danh sách sản phẩm.')
      }

    } catch (error) {
      console.log(error)
      toast.error('Lỗi tải danh sách sản phẩm: ' + error.message)
      
    }
  }

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(backendUrl + '/api/product/remove', {id}, {headers:{token}})
      if (response.data.success) {
        toast.success(response.data.message || 'Đã ngừng kinh doanh sản phẩm!')
        await fetchList();
      }
      else {
        toast.error(response.data.message || 'Không thể ngừng kinh doanh sản phẩm.')
      }
    } catch (error) {
      console.log(error)
      toast.error('Lỗi khi ngừng kinh doanh sản phẩm: ' + error.message)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])
  return (
    <div id='admin-product-list-page'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4'>
        <div>
          <h2 className='text-xl font-semibold text-gray-800'>Danh Sách Sản Phẩm</h2>
          <p className='text-sm text-gray-500 mt-1'>
            Quản lý toàn bộ sản phẩm đang hiển thị trên cửa hàng Unikclo ({list.length} sản phẩm).
          </p>
        </div>
        <button
          id='refresh-products-btn'
          name='refreshProducts'
          type='button'
          onClick={() => fetchList(true)}
          className='border border-gray-300 bg-white px-4 py-2 text-sm rounded hover:bg-gray-100 transition self-start sm:self-auto'
        >
          Làm mới danh sách
        </button>
      </div>

      <div id='admin-product-table' className='flex flex-col gap-2'>

        {/* List Table Title */}
        <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-2 px-3 border bg-gray-100 text-sm'>
          <b>Hình ảnh</b>
          <b>Tên sản phẩm</b>
          <b>Danh mục</b>
          <b>Giá bán</b>
          <b className='text-center'>Thao tác</b>
        </div>
        
        {/* Product List */}
        {list.length === 0 ? (
          <p id='product-list-empty' className='text-gray-500 py-8 text-sm text-center'>
            Chưa có sản phẩm nào trong hệ thống.
          </p>
        ) : (
          list.map((item) => (
            <div id={`admin-product-row-${item._id}`} className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-2 px-3 border bg-white text-sm' key={item._id}>
              <img className='w-12' src={item.image[0]} alt={item.name} />
              <p id={`admin-product-name-${item._id}`}>{item.name}</p>
              <p id={`admin-product-category-${item._id}`}>{categoryLabels[item.category] || item.category}</p>
              <p id={`admin-product-price-${item._id}`}>{formatPrice(item.price)}</p>
              <div className='text-right md:text-center'>
                <button
                  id={`remove-product-btn-${item._id}`}
                  name={`removeProduct_${item._id}`}
                  type='button'
                  onClick={() => removeProduct(item._id)}
                  title='Ẩn sản phẩm khỏi cửa hàng nhưng vẫn giữ nguyên lịch sử đơn hàng đã đặt'
                  className='text-red-600 hover:text-red-800 font-medium px-2 py-1 cursor-pointer'
                >
                  Ngừng bán
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default List
