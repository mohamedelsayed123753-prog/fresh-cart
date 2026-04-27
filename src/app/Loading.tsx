import React from 'react'
import { Hourglass } from 'react-loader-spinner'

export default function Loading() {
  return <>
  <div className='bg-gray-200 h-screen flex items-center justify-center'>


<Hourglass
visible={true}
height="80"
width="80"
ariaLabel="hourglass-loading"
wrapperStyle={{}}
wrapperClass=""
colors={['#306cce', '#72a1ed']}
/>




  </div>
  
  </>
}
