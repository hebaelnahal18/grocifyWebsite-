import { IoIosArrowForward } from "react-icons/io";
export default function Footer() {
  return (
    <footer className="bg-zinc-100  py-10 ">
      <div className="flex flex-wrap gap-y-10 max-w-[1400px] mx-auto px-10 ">
        <div className="flex-1 basis-[300px]">
          <a href="#" className="text-3xl font-bold ">
            Gr<span className="text-orange-500 uppercase">o</span>cify
          </a>
          <p className="text-zinc-600 mt-6 max-w-[350px]  ">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
          <p className="text-zinc-800 mt-6 max-w-[350px]  ">
            2026 &copy; All Rights Reserved
          </p>
        </div>

        <ul className="flex-1">
          <li className="mt-6">
            <h5 className="text-zinc-800 text-2xl font-bold">Company</h5>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 text-zinc-800 mt-6 ">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 text-zinc-800 mt-6 ">
              FAQ'S
            </a>
          </li>
        </ul>
        <ul className="flex-1">
          <li className="mt-6">
            <h5 className="text-zinc-800 text-2xl font-bold">Support</h5>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 text-zinc-800 mt-6 ">
              Support Center
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 text-zinc-800 mt-6 ">
              FeedBack
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 text-zinc-800 mt-6 ">
              Contact us
            </a>
          </li>
        </ul>
         <div className="flex-1" >
            <h5 className="text-zinc-800 text-2xl font-bold">Stay Connected</h5>
            <p className="mt-6 text-zinc-600 ">
                Questions or FeedBack ? <br/>
                we'd love to hear from you
            </p>
            <div className="flex bg-white rounded-lg p-1 mt-6 ">
                <input type="email" name="email" id="email" autoComplete="off" placeholder="Email Address" className="h-[5vh] pl-4 flex-1 focus:outline-none"/>
                <button className=" text-white text-2xl bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg hover:to-orange-600 cursor-pointer">
                    <IoIosArrowForward />
                </button>
            </div>
         </div>
      </div>
    </footer>
  );
}
