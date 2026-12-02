import {useContext, useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  
  const {productId} = useParams();
  const {products, formatPrice, addToCart} = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('')

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0])
        return null;
      }
    })
  }

  useEffect(()=>{
    fetchProductData();
  }, [productId, products])

  return productData ? (
    <div id='product-detail-page' className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* product data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* product images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row '>
          <div id='product-thumbnails' className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full '>
            {
              productData.image.map((item, index) => (
                <img id={`product-thumb-${index}`} onClick={() => setImage(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex flex-shrink-0 cursor-pointer' alt={`${productData.name} ${index + 1}`} />
              ))
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img id='product-main-image' className='w-full h-auto' src={image} alt={productData.name} />
          </div>
        </div>
        
        {/* Product Info */}
        <div className='flex-1 '>
          <h1 id='product-title' className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p id='product-review-count' className='pl-2'>{122}</p>
          </div>
          <p id='product-price' className='mt-4 text-3xl font-medium'>{formatPrice(productData.price)}</p>
          <p id='product-description' className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Chọn kích cỡ</p>
            <div id='product-size-options' className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button id={`size-btn-${item}`} name='productSize' type='button' onClick={() => setSize(item)} className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`} key={index}>{item}</button>
              ))}
            </div>
          </div>
          <button id='add-to-cart-btn' name='addToCart' type='button' onClick={()=>addToCart(productData._id, size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>THÊM VÀO GIỎ HÀNG</button>
          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-500 flex flex-col gap-1 mt-5'>
              <p>Sản phẩm chính hãng 100%.</p>
              <p>Hỗ trợ thanh toán khi nhận hàng (COD) cho sản phẩm này.</p>
              <p>Chính sách đổi trả và đổi size dễ dàng trong vòng 7 ngày.</p>
          </div>
        </div>
      </div>

      {/* Description and Review section */}
      <div className='mt-20'>
        <div className='flex'>
            <b id='tab-description' className='border px-5 py-3 text-sm'>Mô tả chi tiết</b>
            <p id='tab-reviews' className='border px-5 py-3 text-sm'>Đánh giá (122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500 leading-relaxed'>
          <p>
            Trang phục được thiết kế theo phong cách tối giản hiện đại, dễ dàng phối hợp cùng nhiều phụ kiện khác nhau từ môi trường công sở, dạo phố cho đến những buổi gặp gỡ cuối tuần. Chất liệu vải được xử lý mềm mịn, thoáng khí, thấm hút mồ hôi tốt và giữ phom dáng ổn định sau nhiều lần giặt.
          </p>
          <p>
            Hướng dẫn bảo quản: Khuyến khích giặt nhẹ bằng nước lạnh hoặc sử dụng túi giặt, lộn trái sản phẩm khi phơi ở nơi thoáng mát tránh ánh nắng gắt trực tiếp và ủi ở nhiệt độ trung bình để giữ màu sắc luôn bền đẹp như mới.
          </p>
        </div>
      </div>

      {/* Display related products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />

    </div>
  ) : <div className='opacity-0'></div>
}

export default Product
