"use server"

import { auth, clerkClient } from "@clerk/nextjs/server";
import { Roles } from "../../../types/globals";
import { revalidatePath } from "next/cache";

export async function setRole(formdata:FormData) {
    const {sessionClaims } =await auth();
    if(sessionClaims?.metadata?.role !== "admin"){
        throw new Error("not authorized")
    }
    const client=await clerkClient()
 const id = formdata.get("id") as string 
 const role= formdata.get("role") as Roles

try {
    await client.users.updateUser(id,{
        publicMetadata:{role},
    });
    revalidatePath("/admin")
} catch {
    
throw new Error("faild to set role")
}}


export async function removeRole(formdata:FormData) {
    const {sessionClaims } =await auth();
    if(sessionClaims?.metadata?.role !== "admin"){
        throw new Error("not authorized")
    }
    const client=await clerkClient()
 const id = formdata.get("id") as string 

try {
    await client.users.updateUser(id,{
        publicMetadata:{role:null},
    });
     revalidatePath("/admin")
} catch {
    
throw new Error("faild to remove role")
}}