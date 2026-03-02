import Banner from "../Banner/Banner";
import ProductsList from "../ProductList/ProductList.js";
import Cards from "../Cards/Cards.jsx";
import Category from "../Category/Category.jsx";


export default function CategoryPage({title,bgImage,categories=[]}){
    let filteredItems=categories.includes("All")? ProductsList : ProductsList.filter((product)=> categories.includes(product.category))
    const renderProducts=filteredItems.map((product)=>{
        return(
            <Cards image={product.image} name={product.name} price={product.price}/>
        )

    })

    return(
        <>
        <Banner title={title} bgImage={bgImage} />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10">
            {renderProducts}
        </div>
        </>
    )
}