 "use server"




 
  export async function addProductToCart( id:string ) {
        
        console.log("Add To Cart");

// const token = await getMyToken()


        const res = await fetch ("https://ecommerce.routemisr.com/api/v2/cart" , {
            method:"post",
            body: JSON.stringify({ productId : id }),
            headers: {
                "Content-Type" : "application/json"
            }
        })
        
    }