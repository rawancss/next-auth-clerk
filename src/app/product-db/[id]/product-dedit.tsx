
"use client"

import { FormState ,editProduct } from "@/actions/products";
import { useActionState } from "react";
import { Product } from "../page";


export default  function Editproductform({product}:{product:Product}){
    const initialState:FormState={
        errors:{},
    }
    const editproductwithID = editProduct.bind(null,product.id)
    const [state,formaction,ispending]=
    useActionState(
      editproductwithID,
         initialState
        );
  
   

return (
     <div className="mt-64  ">
    <form action={formaction} className="p-4 space-y-4 max-w-96 mx-auto bg-gray-800 rounded-lg shadow-lg">
     
        <label
        htmlFor="title"
        className="block text-white text-sm font-bold mb-2">Title
        <input
        id="title"
        type="text"
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        name="title"
        defaultValue={product.title}
        />
       
        </label>
{
    state.errors.title &&(
        <p className="text-red-500">{state.errors.title}</p>
    )
}
        <label
        htmlFor="price"
        className="block text-white text-sm font-bold mb-2">Price
         <input
        id="price"
        type="number"
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        name="price" 
        defaultValue={product.price}
        />
       
        </label>
{
    state.errors.price &&(
        <p className="text-red-500">{state.errors.price}</p>
    )
}
       <label
       htmlFor="description"
       className="block text-white text-sm font-bold mb-2">Description
         <textarea
        id="description"
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24 resize-none"
        name="description"
        defaultValue={product.description ?? ""}
      
        />
        </label>
        {
    state.errors.description &&(
        <p className="text-red-500">{state.errors.description}</p>
    )
}
       {/* <Submit /> */}
        <button
        type="submit"
         className="block w-full p-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md focus:outline-none focus:shadow-outline transition duration-150 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed"
    disabled={ispending}
    >add product</button>
    </form>
    </div>
)


}