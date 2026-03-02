import Heading from "../Heading/Heading.jsx";
import { useState } from "react";
import ProductList from "../ProductList/ProductList.js";
import Cards from "../Cards/Cards.jsx";
import { Link } from "react-router-dom";


export default function Proudcts(){
    const categories=["All","Fruits","Vegetables","Dairy","SeaFood"]
    const [activeTab,setActiveTab]=useState("All");
    let filteredItems=activeTab==="All"? ProductList : ProductList.filter((product)=> product.category===activeTab)


    const renderCards=filteredItems.slice(0,8).map((product)=>{
        return(
            <Cards image={product.image} name={product.name} price={product.price} key={product.id}/>
        )

    })

    return(
        <section>
            <div className="max-w-[1400px] mx-auto px-10 py-20 ">
            <Heading highlight="Our" heading="Products"/>
            {/* Tabs */}
            <div className="flex flex-wrap gap-3 justify-center mt-10">
                    {categories.map((categry)=>{
                        return(
                            <button key={categry} className={` px-5 py-2 text-lg rounded-lg  cursor-pointer ${activeTab===categry? "bg-gradient-to-b from-orange-400 to-orange-500 text-white":"bg-zinc-100"}`} onClick={()=>{setActiveTab(categry)}} >
                                {categry}
                            </button>
                        )

                    })}
            </div>
            {/* Product Listing */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-9 mt-20">
                {renderCards}
            </div>
            <div className="mt-15 mx-auto w-fit">
          <Link
            to="/allproducts"
            className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:to-orange-600 transition-all duration-300 cursor-pointer"
          >
                View All
          </Link>
            </div>
            </div>
        </section>
    )
}
