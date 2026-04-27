import { getAllCtegories } from "@/services/Categories";
import Link from "next/link";
import React from "react";

export default async function ShopByCategory() {
  const Categories = await getAllCtegories();

  return (
    <>
      <div className="mx-auto w-10/12 p-5">
        <div className="flex justify-between my-2">
          <h2> Shop By Category</h2>
          <Link href="/Categories">view all </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {Categories.map((item) => (
            <div key={item._id} className="border shadow-xl p-5 rounded-2xl">
              <img className="w-20 h-20 m-auto rounded-full" src={item.image} alt={item.name} />
              <h3 className="text-center text-lg">{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
