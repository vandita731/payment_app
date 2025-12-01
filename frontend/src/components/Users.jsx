import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
export default function Users(){
    const [users, setUsers] = useState([]);
    const [filter, setFilter] = useState("");

    useEffect(() =>{
        axios.get("https://payment-app-u9a0.onrender.com/api/v1/user/bulk?filter="+filter)
            .then(responce =>{
                setUsers(responce.data.user)
            })
    },[filter])

    return (
        <div className="p-5">
            <div className="text-xl font-medium mb-4">Users</div>
            <input onChange={(e) =>{
                setFilter(e.target.value)
            }} type="text" className="w-full px-4 py-2 rounded-xl border border-gray-200  bg-gray-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent mb-5" placeholder=" Search Users..." />
            {users.map(user => <User user={user}></User>)}
        </div>
    )
}

function User({user}){
    const navigate = useNavigate()
    return (
        <div className="flex justify-between">
        <div className="flex p-3">
            <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center  mt-1 mr-2 ">
                <div className="flex flex-col justify-center h-full text-xl">
                    {user.firstName[0]}
                </div>
            </div>
            <div className="flex flex-col justify-center h-ful">
                <div>
                    {user.firstName} {user.lastName}
                </div>
            </div>
        </div>

        <div className="flex flex-col justify-center h-ful">
            <button onClick={() =>{
                navigate("/send?id="+user._id+"&name="+user.firstName)
            }} className="w-full  bg-black text-white font-medium p-3 rounded-xl text-center">Send Money</button>
        </div>
    </div>
    )
}