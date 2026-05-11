 import {NextRequest, NextResponse} from "next/server";
export async function GET( req : NextRequest) {
const res = await fetch ("https://ecommerce.routemisr.com/api/v1/products")
const finalRes = await res.json()

const users = [{
    name:"moahamed", 
    address: "sedibeshr" , 
    age: 26,
    favourite: "music"
}]

return NextResponse.json( users )
}