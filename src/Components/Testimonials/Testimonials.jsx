import Heading from "../Heading/Heading";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { v4 as uuidv4 } from "uuid";
import Customar1 from "../../assets/customer2.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { FaStar } from "react-icons/fa6";


export default function Testimonials() {
  return (
    <section>
      <div className="max-w-[1400px]  px-10 mx-auto py-20 ">
        <Heading highlight="Customers" heading="Saying" />
        <div className="flex justify-end mt-5  py-5 gap-x-3">
          <button className="custom-prev text-2xl rounded-lg w-11 h-11 bg-zinc-100 text-zinc-800  flex justify-center items-center hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            {" "} 
            <IoIosArrowBack />{" "}
          </button>
          <button className="custom-next text-2xl rounded-lg w-11 h-11 bg-zinc-100 text-zinc-800 flex justify-center items-center hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500  hover:text-white cursor-pointer">
            <IoIosArrowForward />
          </button>
        </div>
        <Swiper 
        navigation={{
            nextEl:'.custom-next',
            prevEl:'.custom-prev'

        }} 
        loop={true}
        breakpoints={{
            640:{slidesPerView:1  ,spaceBetween:20},
            768:{slidesPerView:2  ,spaceBetween:20},
            1024:{slidesPerView:3 ,spaceBetween:20 },

        }}
        modules={[Navigation]} className="mySwiper">
          {review.map((item) => {
            return (
              <SwiperSlide className="  bg-zinc-100 rounded-xl p-8 ">
                <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-full bg-zinc-100 outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                    <img src={item.image} alt="" className="w-full h-full rounded-full object-cover" />
                  </div>

                  <div>
                    <h5 className="text-xl font-bold ">{item.name}</h5>
                    <p className="text-zinc-600 ">{item.profation}</p>
                    <span className="flex text-yellow-400 mt-3 text-xl gap-1">{Array.from({length:item.rating}, () => <FaStar />)}</span>
                  </div>
                </div>
                <div className="mt-10 max-h-[15vh]">
                  <p className="text-zinc-600">{item.para} </p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>


      </div>
    </section>
  );
}
const review = [
  {
    id: uuidv4(),
    name: "Ahmed Jehad",
    profation: "Student in SU",
    rating: 3.5,
    para: "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!",
    image: Customar1,
  },
  {
    id: uuidv4(),
    name: "Heba Elnahal",
    profation: "Chef",
    rating: 4,
    para: "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!",
    image: "",
  },
  {
    id: uuidv4(),
    name: "Nada ",
    profation: "Marketing Manager",
    rating: 3.5,
    para: "Shopping online with FreshBasket has saved me so much time. I trust them for my family's weekly groceries—always fresh, affordable, and reliable.",
    image: "",
  },
  {
    id: uuidv4(),
    name: "layla",
    profation: "Fitness Coach",
    rating: 3,
    para: "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
    image: "",
  },
  {
    id: uuidv4(),
    name: "lama",
    profation: "Nutritionist",
    rating: 5,
    para: "FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.",
    image: "",
  },
];
