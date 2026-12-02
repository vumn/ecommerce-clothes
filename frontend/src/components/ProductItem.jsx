import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom';

const ProductItem = ({id, image, name, price, idPrefix = 'product-card'}) => {

    const {formatPrice} = useContext(ShopContext);

  return (
    <Link id={`${idPrefix}-${id}`} className='product-card text-gray-700 cursor-pointer' to={`/product/${id}`}>
      <div className='overflow-hidden'>
        <img className='hover:scale-110 transition ease-in-out' src={image[0]} alt={name} />
      </div>
      <p id={`${idPrefix}-name-${id}`} className='pt-3 pb-1 text-sm'>{name}</p>
      <p id={`${idPrefix}-price-${id}`} className='text-sm font-medium'>{formatPrice(price)}</p>
    </Link>
  )
}

export default ProductItem
