import { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {

  const {products, search, showSearch} = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setfilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev=>prev.filter(item => item !== e.target.value))
    }
    else {
      setCategory(prev => [...prev, e.target.value]);
    }
  }

  const toggleSubCategory = (e) => {

    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev=>prev.filter(item => item !== e.target.value))
    }
    else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilter = () => {

    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
    }
    setfilterProducts(productsCopy)
  }

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case 'low-high': 
        setfilterProducts(fpCopy.sort((a, b)=>(a.price - b.price)));
        break;
      case 'high-low':
        setfilterProducts(fpCopy.sort((a,b) => (b.price - a.price)));
        break;
      default:
        applyFilter();
        break;
    }
  }


  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products]);

  useEffect(()=>{
    sortProduct();
  }, [sortType])

  return (
    <div id='collection-page' className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      
      {/* Filter Options */}
      <div id='filter-sidebar' className='min-w-60'>
        <p id='filter-toggle-btn' onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>BỘ LỌC
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        </p>
        
        {/* Category Filter */}
        <div id='category-filter-box' className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>DANH MỤC</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <label htmlFor='filter-category-men' className='flex gap-2 cursor-pointer'>
              <input id='filter-category-men' name='category' className='w-3' type="checkbox" value={'Men'} onChange={toggleCategory} />Nam
            </label>
            <label htmlFor='filter-category-women' className='flex gap-2 cursor-pointer'>
              <input id='filter-category-women' name='category' className='w-3' type="checkbox" value={'Women'} onChange={toggleCategory} />Nữ
            </label>
            <label htmlFor='filter-category-kids' className='flex gap-2 cursor-pointer'>
              <input id='filter-category-kids' name='category' className='w-3' type="checkbox" value={'Kids'} onChange={toggleCategory}/>Trẻ em
            </label>
          </div>
        </div>

        {/* Subcategory Filter */}
        <div id='subcategory-filter-box' className={`border border-gray-300 pl-5 py-3 mt-6 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>PHÂN LOẠI</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <label htmlFor='filter-type-topwear' className='flex gap-2 cursor-pointer'>
              <input id='filter-type-topwear' name='subCategory' className='w-3' type="checkbox" value={'Topwear'} onChange={toggleSubCategory}/>Áo
            </label>
            <label htmlFor='filter-type-bottomwear' className='flex gap-2 cursor-pointer'>
              <input id='filter-type-bottomwear' name='subCategory' className='w-3' type="checkbox" value={'Bottomwear'} onChange={toggleSubCategory}/>Quần & Chân váy
            </label>
            <label htmlFor='filter-type-winterwear' className='flex gap-2 cursor-pointer'>
              <input id='filter-type-winterwear' name='subCategory' className='w-3' type="checkbox" value={'Winterwear'} onChange={toggleSubCategory} />Đồ thu đông
            </label>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className='flex-1'>

        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-base sm:text-2xl mb-3'>
          <Title text1={'TẤT CẢ'} text2={'BỘ SƯU TẬP'} />
          {/* Product Sort */}
          <select id='product-sort-select' name='sortType' onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2 py-1.5'>
            <option value="relevant">Sắp xếp: Phổ biến nhất</option>
            <option value="low-high">Sắp xếp: Giá thấp đến cao</option>
            <option value="high-low">Sắp xếp: Giá cao đến thấp</option>
          </select>
        </div>

        <p className='text-sm text-gray-600 mb-6 leading-relaxed'>
          Khám phá trọn bộ các thiết kế thời trang nam, nữ và trẻ em theo mùa của Unikclo. Từng sản phẩm được chú trọng vào chất liệu bền đẹp, phom dáng dễ mặc và tính ứng dụng linh hoạt cho mọi hoàn cảnh.
        </p>

        {/* Map Products */}
        {filterProducts.length > 0 ? (
          <div id='collection-products-grid' className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
            {
              filterProducts.map((item, index) => (
                <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />
              ))
            }
          </div>
        ) : (
          <p id='collection-empty-message' className='text-center text-gray-500 py-12 text-sm'>
            Không tìm thấy sản phẩm nào phù hợp với tiêu chí lọc hiện tại.
          </p>
        )}

      </div>
    </div>
  )
}

export default Collection
