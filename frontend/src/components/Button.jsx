import { Link } from "react-router-dom";

export default function Button({title , detail , link , to , onclick}){
    return(
        <div>
            <button onClick={onclick} className="w-full  bg-black  text-white font-medium py-3 my-5 rounded-xl text-center  ">{title}</button>
            <div className="flex justify-center">
                <div>{detail} <Link to={to}>{link}</Link></div>
                
            </div>
        </div>
    )
}