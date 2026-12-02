import  { useEffect, useState, useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
// import Product from '../pages/Product';
import ProductItem from './ProductItem';

const BestSeller = () => {
    const {products} = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        // console.log("Du lieu ban dau", products)
        // Đảm bảo products có tồn tại và là mảng trước khi filter
        if (products && products.length > 0) {
            const bestProduct = products.filter((item) => item.bestSeller);
            // console.log("du lieu sau", bestProduct);
            setBestSeller(bestProduct.slice(0, 5));
        }
    }, [products])

  return (
    <div id='bestseller-section' className='my-10'>
      <div className='text-center text-3xl py-8'>
        <Title text1={'SẢN PHẨM'} text2={"BÁN CHẠY"} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
            Những mẫu trang phục được khách hàng yêu thích và săn đón nhiều nhất nhờ sự kết hợp hoàn hảo giữa tính ứng dụng cao, độ bền đẹp và xu hướng thời thượng.
        </p>
      </div>
      <div id='bestseller-grid' className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
            bestSeller.map((item, index) => (
                <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} idPrefix='bestseller-product' />
            ))
        }
      </div>
    
    </div>
  )
}

export default BestSeller

