import { Button } from "@/components/ui/button";
import { getProductById } from "@/services/Products";
import { FaStar } from "react-icons/fa";

export default async function page({ params }: { params: Promise<{ id: string }> }) {
  console.log(params);
  const myParams = await params;
  console.log("myParams", myParams);

  const product = await getProductById(myParams.id);
  return (
    <div className="h-screen p-3 mx-auto grid grid-cols-4 w-10/12 items-center bg-gray-100">
      <div className="col-span-1 ">
        {" "}
        <img
          className="w-full"
          src={product?.imageCover}
          alt={product?.title}
        />
      </div>
      <div className="col-span-3">
        <div>
          <span className="text-sm text-white bg-green-500 rounded-2xl p-3 mx-3 ">
            {" "}
            {product?.category.name}{" "}
          </span>
          <span className="text-sm text-white bg-green-500 rounded-2xl p-3 mx-3">
            {" "}
            {product?.brand.name}{" "}
          </span>
        </div>
        <h1 className=" font-semibold text-2xl my-3">{product?.title}</h1>
        <div className="flex gap-2 items-center">
          <FaStar className="text-yellow-500" /> {product?.ratingsAverage}
        </div>
        <p className="text-gray-700">{product?.description}</p>
        <div className="flex gap-4 p-2">
          <Button className="w-1/2 text-2xl py-5 cursor-pointer bg-green-500"> Add To Cart</Button>
          <Button className="w-1/2 text-2xl py-5 cursor-pointer bg-sky-500"> Add To Whishlist</Button>
        </div>
      </div>
    </div>
  );
}
