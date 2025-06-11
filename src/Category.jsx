import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { LiaPastafarianismSolid } from "react-icons/lia";
import { MdOutlineDomain } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";

export const categories= [
    {
        id: 1,
        name:"All",
        image: <TiThSmall className="w-[50px] h-[50px] text-green-400"/>
    },
    {
        id: 2,
        name: "breakfast",
        image:<MdOutlineFreeBreakfast className="w-[50px] h-[50px] text-green-400"/>
    },
    {
        id: 3,
        name: "soups",
        image:<TbSoup className="w-[50px] h-[50px] text-green-500"/>
    },
    {
        id: 4,
        name: "pasta",
        image:<LiaPastafarianismSolid className="w-[50px] h-[50px] text-green-400"/>
    },
    {
        id: 5,
        name: "main",
        image:<MdOutlineDomain className="w-[50px] h-[50px] text-green-400"/>
    },
    {
        id: 6,
        name: "pizza",
        image:<GiFullPizza className="w-[50px] h-[50px] text-green-400"/>
    },
    {
        id: 7,
        name: "burger",
        image:<GiHamburger className="w-[50px] h-[50px] text-green-400"/>
    },
]

export default categories