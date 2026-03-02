import CategoryPage from "../CategoryPage/CategoryPage.jsx";
import BgFruits from "../../assets/Fruits-banner.jpg";
export default function Fruits() {
    return(
        <div>
            <CategoryPage title="Fruits & Veggies" bgImage={BgFruits} categories={['Fruits']}/>
        </div>
    )
}
