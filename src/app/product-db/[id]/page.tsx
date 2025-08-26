"use client"
//dynamic update ...>>products-db/4 
import { getProduct } from "@/prisma-db";


import { Product } from "../page";
import { notFound } from "next/navigation";
import Editproductform from "./product-dedit";


export default async function editproductPage({params}:
    { params:Promise<{id:string}>}){
    const {id} =await params;
    const product:Product | null =await getProduct(parseInt(id))
    if(!product){
        notFound();
    }
return <Editproductform product={product} />    
}