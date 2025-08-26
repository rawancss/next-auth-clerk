
"use client"
import { useAuth } from '@clerk/nextjs';
import { useState } from 'react'

export const Countr =()=> {
    const[count,setcount]=useState(0);
  const{isLoaded,userId,sessionId,getToken}=  useAuth();
  if(!isLoaded || !userId){
    return null;
  }
  return (
    <>    <div>Count:{count}</div>
    <button onClick={()=> setcount(count +1)}> increment +</button>
    </>

  )
}
