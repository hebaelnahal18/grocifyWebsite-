import CategoryPage from "../CategoryPage/CategoryPage.jsx";
import BgSeaFood from "../../assets/SeaFood-banner.jpg";
export default function SeaFood(){
    return(
        <>
       <CategoryPage title="Meat & Sea Food " bgImage={BgSeaFood} categories={['Meat','SeaFood']}/>
        </>
    )
}