import axios from "axios"

export default function Balance({balance}){
    return <div className="text-xl font-medium p-5">
        Your Balance Rs.{balance}
    </div>
}