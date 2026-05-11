"use client"
import React from 'react'
import { addProductToCart } from '../_action/cart.action'
// import addProductToCart from '../_action/cart.action'

export default function AddToCardBtn({ productId }: { productId: string }) {
    

  return (
       <button onClick={() => addProductToCart(productId)} className="bg-green-600 p-2 h-10 w-10 rounded-full text-white  flex items-center justify-center ">
                   
                    +
                  </button>
  )
}
