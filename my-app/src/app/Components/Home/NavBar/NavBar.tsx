
import NavBarIcon from "../../../../../public/Images/NavBar.webp";
import Image from "next/image";
import ServiceTab from "./SmallComponents/ServiceTab";
export default function NavBar(){

   
    return(

<div className="navbar absolute left-1/2 -translate-x-1/2 w-3/4 bg-amber-400 text-white rounded-[15px] shadow-[0_0_25px_rgba(251,191,36,0.8)]">
    <div className="container flex items-center justify-between py-[5px] px-[25px] transition-all">
      <span className="text-lg font-semibold">09029026223</span>

      <div className="menu flex items-center">
        <a href="#"
           className="inline-block whitespace-nowrap ml-[14px] px-[14px] py-[6px] text-white text-[14px] font-medium rounded-[15px] border border-dashed border-white transition-colors duration-300 hover:bg-white hover:text-amber-400">
          گالری خدمات
        </a>

        <a href="#"
           className="inline-block whitespace-nowrap ml-[14px] px-[14px] py-[6px] text-white text-[14px] font-medium rounded-[15px] border border-dashed border-white transition-colors duration-300 hover:bg-white hover:text-amber-400">
          تماس با ما
        </a>

       <ServiceTab></ServiceTab>

        <a href="#"
           className="inline-block whitespace-nowrap ml-[14px] px-[14px] py-[6px] text-white text-[14px] font-medium rounded-[15px] border border-dashed border-white transition-colors duration-300 hover:bg-white hover:text-amber-400">
          مقالات
        </a>

        <a href="#"
           className="inline-block whitespace-nowrap ml-[14px] px-[14px] py-[6px] text-white text-[14px] font-medium rounded-[15px] border border-dashed border-white transition-colors duration-300 hover:bg-white hover:text-amber-400">
          صفحه اصلی
        </a>
      </div>

      <div className="flex items-center">
        
        <Image className="navbaricon h-[60px] w-auto mr-[30px] object-contain"
             src={NavBarIcon} alt="لوگو"/>
      </div>
    </div>
  </div>


     

    );
}