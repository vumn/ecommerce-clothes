import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {

    const {products} = useContext(ShopContext);
    const [latestProducts, setLatestProduct] = useState([]);

    useEffect(() => {
        setLatestProduct(products.slice(0,10));
    }, [products])

  return (
      <div id='latest-collection-section' className='my-10'>
        <div className='text-center py-8 text-3xl'>
            <Title text1={'BỘ SƯU TẬP'} text2={'MỚI NHẤT'} />
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                Khám phá những thiết kế thời trang mới nhất từ Unikclo với form dáng hiện đại, chất liệu thoáng mát và bảng màu tinh tế cho phong cách thường ngày của bạn.
            </p>
        </div>
        
        {/* Rendering products */}
        <div id='latest-collection-grid' className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {
                latestProducts.map((item, index) => (
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} idPrefix='latest-product'/>
                ))
            }
        </div>
      </div>
  )
}

export default LatestCollection
