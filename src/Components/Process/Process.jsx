import Heading from "../Heading/Heading.jsx";
import { v4 as uuidv4 } from "uuid";
import { TbCircleNumber1Filled ,TbCircleNumber2Filled,TbCircleNumber3Filled,TbCircleNumber4Filled} from "react-icons/tb";
import { PiPlant ,PiFactory} from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";




export default function Process(){
    const renderSteps=steps.map((step)=>{
        return(
            <div key={step.id} className={`flex-1 basis-[300px] ${step.id2%2 ===0 ? 'md:-mt-100':''}`}>
                <span className="flex justify-center items-center w-18 h-18 mx-auto text-8xl bg-zinc-800 text-white outline-[3px] outline-offset-7 outline-zinc-800 rounded-full outline-dashed">{step.number}</span>
               
                    <div className="flex items-center gap-x-5 mt-10">
                        <span className="flex  justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{step.icon}</span>
                   
                    <div className="flex-1">
                        <h4 className="text-zinc-800 text-3xl font-bold">{step.title}</h4>
                        <p className="text-zinc-600 mt-2">{step.desciption}</p>
                    </div>
                     </div>
                </div>
           
        )
    })
    return(
        <section>
           <div className="max-w-[1400px]  px-10 py-20 ">
          <div className="mr-auto w-fit">  <Heading highlight="Our" heading="Process"/>
          </div>
          <div className="flex flex-wrap gap-y-17 items-center justify-center  md:mt-20 mt-10 md:pt-50">
              {renderSteps}
          </div>
            </div>
        </section>
    )
}
const steps=[
    { id:uuidv4(),
        id2:1,
        number:<TbCircleNumber1Filled />,
        title:"Sourcing",
        desciption:"It is a long established fact that a reader",
        icon:<PiPlant />
    },
        { id:uuidv4(),
            id2:2,
        number:<TbCircleNumber2Filled />,
        title:"Manufacturing",
        desciption:"It is a long established fact that a reader",
        icon:<PiFactory/>
    },
        { id:uuidv4(),
            id2:3,
        number:<TbCircleNumber3Filled />,
        title:"Quality Control",
        desciption:"It is a long established fact that a reader",
        icon:<SlBadge />
    },
        { id:uuidv4(),
            id2:4,
        number:<TbCircleNumber4Filled />,
        title:"Logistics",
        desciption:"It is a long established fact that a reader",
        icon:<BsTruck />
    },
]