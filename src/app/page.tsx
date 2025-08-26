import Form from "next/form";
import SideBar from "./SideBar";
import Link from "next/link";
import { Countr } from "@/components/ui/counter";


export default function Home() {
  return (
  
  <>
  <div className="flex justify-center items-center w-full ">
<Form action="/product-db" className="flex gap-2 w-full max-w-sm">
    <input 
    name="query"
    className="flex-1 px-4 py-2 rounded-lg border border-green-300 focus:outline-none"
    placeholder="Search products" />
    <button type="submit" className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Search</button>
</Form>
</div>
<Countr />
<div className="flex">
      <SideBar />
 <div className="grid grid-cols-2 md:grid-cols-4 gap-9 m-30 mx-auto w-fit">
 <div className="bg-green-100 h-64 w-64 rounded-4xl hover:bg-amber-200 shadow-md flex justify-center items-center">
  <Link href="/product-db" className="h-full w-full flex justify-center items-center">
    create product
  </Link>
</div> <div className="bg-green-100 h-64 w-64 rounded-4xl hover:bg-amber-200 shadow-md flex justify-center items-center">
  <Link href="/products-db-create" className="h-full w-full flex justify-center items-center">
    create product
  </Link>
</div>

<div className="bg-green-100 h-64 w-64 rounded-4xl hover:bg-amber-500 drop-shadow-lg"></div>
  <div className="bg-green-100 h-64 w-64 rounded-4xl hover:bg-amber-600 drop-shadow-lg"></div>
</div>
    </div>
    </>

  );
}



// w-fit sets the grid container's width to be just large enough to fit its content.

// mx-auto automatically sets the left and right margins to auto, which centers the block-level element horizontally on the page.