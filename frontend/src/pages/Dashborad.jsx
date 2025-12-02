import axios from "axios";
import Appbar from "../components/Appbar";
import Balance from "../components/Balance";
import Users from "../components/Users";
import { useEffect, useState } from "react";

export default function Dashborad(){
    const [balance , setBalance]=useState()
    useEffect(()=>{
        axios("https://payment-app-u9a0.onrender.com/api/v1/user/me",{
        headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
        }
        }).then((responce)=>{
            setBalance(responce.data.balance)
        },[])
    })
    return (
        <div className="">
            <Appbar></Appbar>
            <Balance balance={balance ? Math.floor(balance) : 0} />
            <Users></Users>
        </div>
    )
}