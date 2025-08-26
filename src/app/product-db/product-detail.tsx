"use client"
import { removeProduct } from "@/actions/products";
import Form from "next/form";

import Link from "next/link";
import { useOptimistic } from "react";

export type Product={
    id:number;
    title:string;
    price:number;
    description:string | null;
};

export default  function ProductDetail({products}:{products:Product[]}){

   const [optproduct,setoptproduct]= useOptimistic(
    products,(currentProduct,productId)=>{
     return   currentProduct.filter((product)=>product.id !== productId)
    });
    const removeProductbyID=async (productId:number)=>{
        setoptproduct(productId);
        await removeProduct(productId);
    }
    return(
        <>    
        <h1 className="lg:text-9xl md:text-6xl sm:text-2xl flex justify-center items-center font-bold font-serif text-red-400  mt-9 "> PRODUCTS </h1>
            <ul className="grid grid-cols-2 gap-8 space-y-4 mt-8 p-40">
            {optproduct.map((product)=>(
                <li key={product.id} className="p-4 bg-white shadow-md rounded-lg text-gray-700">
                    <h2 className="text-xl font-semibold">{product.title}</h2>
                    <Link href={`/products-db/${product.id}`}>{product.title}</Link>
                    <p>{product.description}</p>
                    <p className="text-lg font-medium"> ${product.price}</p>
                  
                  <Form action={removeProductbyID.bind(null,product.id)}>
                      <button
                    type="submit"
                    className="px-4 py-2 mt-4 text-white bg-red-500 rounded-md hover:bg-red-700 ">DELETE</button>
                    </Form>
                </li>
             

            ))}
        </ul>   </>
    )
}