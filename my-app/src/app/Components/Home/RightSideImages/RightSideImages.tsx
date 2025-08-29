import taj from "../../../../../public/Images/taj.webp"
import Hand from "../../../../../public/Images/dast.webp"
import Image from "next/image";

export default function RightSideImages(){

    return(

        <div className="right-side-container" aria-label="تاج و دست سمت راست صفحه">
        <Image src={taj}    alt="تاج نیلا بیوتی"
        width={650}
        height={650}
        className="crown"
        priority    />
         <Image
        src={Hand}
        alt="دست" className="hand"
        width={800}
        height={600}
        priority
      />
        </div>

    );
}