import Heading from "../Heading/Heading";
import { FaHeart ,FaSeedling} from "react-icons/fa";
import { FaLeaf } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import Basket from "../../assets/basket-full-vegetables.png";
export default function Values(){
    const leftValues=value.slice(0,2).map((value)=>{
        return(
            <div key={value.id} className="flex  md:flex-row-reverse items-center gap-7">
                <div>
                    <span className="flex items-center justify-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{value.icon}</span>
                </div>
                <div className="md:text-right">
                    <h3 className="text-zinc-800 text-3xl font-bold ">{value.title}</h3>
                    <p className="text-zinc-600 mt-2">{value.description}</p>
                </div>
            </div>
        )
    })
    const rightValues=value.slice(2).map((value)=>{
        return(
            <div key={value.id} className="flex items-center gap-7">
                <div >
                    <span className="flex items-center justify-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{value.icon}</span>
                </div>
                <div>
                    <h3 className="text-zinc-800 text-3xl  font-bold ">{value.title}</h3>
                    <p className="text-zinc-600 mt-2">{value.description}</p>
                </div>
            </div>
        )

    })

    return(
<section>
        <div className="max-w-[1400px] mx-auto px-10 py-20 ">
            <Heading highlight="Our" heading="Value"/>
            <div className="flex md:flex-row flex-col gap-15 md:gap-5 mt-15 ">
                {/* left values */}
                <div className="md:min-h-100 gap-15 flex flex-col  justify-between">
                    {leftValues}
                </div>
                <div className="md:flex w-1/2 hidden">
                    <img src={Basket}/>
                    </div>
                    {/* Right values */}
                    <div className="md:min-h-100 gap-15 flex flex-col justify-between">
                        {rightValues}
                    </div>
            </div>
            </div>
            </section>
    )}
    const value=[
        {
            id:1,
            title:"Trust",
            description:"It is a long established fact that a reader will be distracted by the readable.",
            icon:<FaHeart />
        },{
           id:2,
            title:"Always Fresh",
            description:"It is a long established fact that a reader will be distracted by the readable.",
            icon:<FaLeaf/>
        }
        ,{
            id:3,
            title:"Food Safety",
            description:"It is a long established fact that a reader will be distracted by the readable.",
            icon:<FaShieldAlt />
        },{
            id:4,
            title:"100% Organic",
            description:"It is a long established fact that a reader will be distracted by the readable.",
            icon:<FaSeedling/>
        }
    ]