import { productTypes } from '@/types/Product.type';
import Link from 'next/link';
import { CiHeart } from 'react-icons/ci'
import { FaRegEye, FaStar } from 'react-icons/fa'

interface ProductCardpropstype {
    product: productTypes
}

export default function ProductCard({ product }: ProductCardpropstype) {
  return (
<>
 <div
            
            className=" p-3 border rounded-xl flex flex-col gap-2 relative"
          >
            <div className="absolute top-4 right-1 cursor-pointer ">
              <div className=" rounded-full w-8 h-8 border flex items-center justify-center shadow-3xl mx-auto shadow-black">
                
                <CiHeart />
              </div>
              <Link href={`/product/${product.id}`} className=" rounded-full w-8 h-8 border flex items-center justify-center shadow-3xl mx-auto shadow-black mt-3">
                
                <FaRegEye />
              </Link>
            </div>
            <img
              src={product.imageCover}
              alt={product.title}
              className="w-full"
            />

            <p className="font-medium text-gray-700 text-xs">
              {product.category.name}
            </p>

            <h3 className="text-lg font-medium">
              {product.title.split(" ", 2).join(" ")}
            </h3>

            <div className="flex items-center gap-1">
              <FaStar className="text-yellow-400" />
              <span className="text-sm font-semibold">
                {product.ratingsAverage}
              </span>
            </div>

            {product.priceAfterDiscount ? (
              <div className="  flex justify-between w-full items-center">
                <div className="flex flex-row items-center">
                  <span className="font-bold text-lg text-green-600 me-2  ">
                    {product.priceAfterDiscount} EGP
                  </span>
                  <span className="line-through text-red-500 font-sm flex-col    ">
                    {product.price} EGP
                  </span>
                </div>
                <div>
                  <button className="bg-green-600 p-2 h-10 w-10 rounded-full text-white  flex items-center justify-center ">
                    {" "}
                    +{" "}
                  </button>
                </div>
              </div>
            ) : (
              <p className="font-bold text-lg"> {product.price} EGP </p>
            )}
          </div>

</>
  ); 
}
