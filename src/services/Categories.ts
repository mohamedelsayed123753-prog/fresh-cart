import { CategoryTypes } from "@/types/Product.type"



export async function getAllCtegories() :  Promise<CategoryTypes[]> {

    const res = await fetch ("https://ecommerce.routemisr.com/api/v1/categories")
    const finalres = await res.json()
    return finalres.data
}