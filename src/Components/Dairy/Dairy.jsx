import CategoryPage from "../CategoryPage/CategoryPage.jsx";
import BgDairy from "../../assets/Dairy-banner.jpg";
export default function Dairy() {
    return(
        <div>
           <CategoryPage title="Dairy & Eggs"bgImage={BgDairy} categories={['Dairy']}/>
        </div>
    )
}