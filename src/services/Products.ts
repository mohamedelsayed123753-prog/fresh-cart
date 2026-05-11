import { productTypes } from "@/types/Product.type";

 
 

  

  export async function getAllProduct(): Promise<productTypes[]| null> {

try {

   const res = await fetch("https://ecommerce.routemisr.com/api/v1/products" , {
    cache : "force-cache"
   });
    const Finalres = await res.json();
    // console.log(Finalres.data);

    return Finalres.data;
  
} catch (error) {
  console.log(error);
  return null
}
   
  }



export async function  getProductById(id:string) : Promise< productTypes| null  > {
  
  try {

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
    const Finalres = await res.json();
    console.log(Finalres.data);

    return Finalres.data;
  
    
  } catch (error) {
    console.log(error);
    return null
  }
}
