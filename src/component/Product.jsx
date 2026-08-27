import React, { useEffect, useState } from 'react'
import Loader from './Loader';
import { Link } from 'react-router-dom';

const Product = () => {

    const [productdata, setProductdata] = useState([]);
    const [loading, setLoading] = useState(false);

    const getdata = async () => {
        setLoading(true)
        const res = await fetch("https://fakestoreapi.com/products")
        const data = await res.json();
        console.log(data)
        setProductdata(data)
        setLoading(false)
    }
    useEffect(() => {
        getdata()
    }, [])

    if (loading) return <Loader className={'p-25'} />

    return (
        <>
            <div className=' grid
                grid-cols-2
                sm:grid-cols-3
                md:grid-cols-4
                lg:grid-cols-5
                xl:grid-cols-6
                gap-5
                p-4'
            >
                {/* <Loader/> */}
                {productdata.map((items) => {
                    return (

                        <Link
                            key={items.id}
                            to={`/product/${items.id}`}
                        >
                            <ProductCaedItem items={items} />
                        </Link>
                    )
                })}
            </div>
        </>
    )
}

const ProductCaedItem = ({ items }) => {
    return (
        <div className='bg-gray-700 rounded-lg cursor-pointer'>
            <img src={items.image}
                className='aspect-square object-contain p-2'
            />

            <div className='p-5'>
                <h2 className='line-clamp-2 min-h-14 text-xl'>{items.title}</h2>
            </div>
            {/* rating vala section */}

            <div className='flex gap-4 px-2 py-1'>
                <p className='bg-green-600 w-fit px-4 rounded-lg '>⭐{items.rating.rate}</p>
                <p className='text-lg'>{items.rating.count}</p>
            </div>

            <p className='p-2 font-medium text-white-600/50'>{items.price} Rs</p>

        </div>
    )
}

export default Product
