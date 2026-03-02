
import CategoryPage from "../CategoryPage/CategoryPage.jsx";
import BgAll from "../../assets/all-banner.jpg";
export default function AllProducts() {
  return (
    <>
      <CategoryPage title="All Products " bgImage={BgAll} categories={['All']}/>
    </>
  );
}
