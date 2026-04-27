import MySlider from "./_components/MySlider";
import ProductCard from "./_components/ProductCard";

import { getAllProduct } from "@/services/Products";

import image1 from "@images/19b048dcec278f9d9c89514b670e0d9f8909f6dc.png";
import image2 from "@images/blog-img-1.jpeg";
import image3 from "@images/blog-img-2.jpeg";
import { lazy, Suspense } from "react";
import { DNA } from "react-loader-spinner";

const ShopCategoryAsLazyComp = lazy(
  () => import("./_components/ShopByCategory"),
);

const images = [image1.src, image2.src, image3.src];

export default async function Home() {
  const products = await getAllProduct();

  return (
    <>
      <MySlider listOfImage={images} slidesPerView={1} />

      <Suspense
        fallback={
          <div className="w-full h-3 bg-gray-300 text-center text-2xl flex justify-center items-center">
            <DNA
              visible={true}
              height="80"
              width="80"
              ariaLabel="dna-loading"
              wrapperStyle={{}}
              wrapperClass="dna-wrapper"
            />
          </div>
        }
      >
        <ShopCategoryAsLazyComp />
      </Suspense>

      <h2 className="text-2xl font-bold my-4 mx-auto w-10/12">Products</h2>

      <div className="container mx-auto  p-3 w-10/12 grid gap-5 md:grid-cols-4 xl:grid-cols-5">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
