"use server"
import { addProduct, updateProduct ,deleteProduct } from "@/prisma-db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
export type Errors={
    title?:string; 
       price?:string;  
        description?:string  }
        
export type FormState ={ 
  errors:Errors; }

export  async function createProduct(prevstate:FormState,formdata:FormData) {
        "use server"
        const title =formdata.get("title") as string;
        const price=formdata.get("price") as string;
         const description=formdata.get("description") as string;
        
     const errors:Errors={};
       if(!title){
        errors.title="title is required"   }
          if(!price){
        errors.price="price is required" }
          if(!description){
        errors.description="description required"
       }
       if(Object.keys(errors).length >0){
        return {errors};  }
        await addProduct(title,parseInt(price),description);
        redirect("/product-db")}
        
export  async function editProduct(id:number,prevstate:FormState,formdata:FormData) {
        "use server"
        const title =formdata.get("title") as string;
        const price=formdata.get("price") as string;
         const description=formdata.get("description") as string;
       const errors:Errors={};
       if(!title){
        errors.title="title is required"
       }
          if(!price){
        errors.price="price is required"
       }
          if(!description){
        errors.description="description required"
       }
       if(Object.keys(errors).length >0){
        return {errors};
       }
        await updateProduct(id,title,parseInt(price),description);
        redirect("/product-db")
    }

    export async function removeProduct(id:number) {
      await deleteProduct(id); //prisma
      revalidatePath("/product-db") ; //refresh page directly
      
    }
    //how to use ? go to products-db create wrap button by form inside form action 