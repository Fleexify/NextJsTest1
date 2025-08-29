import NavBar from "./Components/Home/NavBar/NavBar";
import PromoVideo from "./Components/Home/Promot/Promot";
import RightSideImages from "./Components/Home/RightSideImages/RightSideImages";

export default function Home() {
   
  return <>
    

   <NavBar></NavBar>
   <RightSideImages></RightSideImages>

    <h1  className="main-text">
    !..ملکه‌ها به تاج نیاز <span className="orange">ندارن</span><br/>
    <span>😍</span>به نیلا <span className="orange">بیوتی</span> نیاز دارن
  </h1>


  <PromoVideo></PromoVideo>




  </>
}
