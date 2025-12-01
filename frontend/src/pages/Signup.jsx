import { useState } from "react";
import Button from "../components/Button";
import Heading from "../components/Heading"
import InputBox from "../components/InputBox";
import SubHeading from "../components/SubHesding";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Signup(){
    const navigate = useNavigate();
    const [first , setFirst] = useState("")
    const [last , setLast] = useState("")
    const [password , setPassword] = useState("")
    const [email , setEmail] = useState("")
   return (
    <div className="min-h-screen flex items-center justify-center bg-gray-400">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
          <Heading title={"Sign Up"}></Heading>
          <SubHeading detail={"Enter your information to create an account"}></SubHeading>
          <InputBox onchange={(e)=>{
            setFirst(e.target.value)
          }} title={"First Name"} placeholder={"John"}></InputBox>
          <InputBox onchange={(e)=>{
            setLast(e.target.value)
          }} title={"Last Name"} placeholder={"Deo"}></InputBox>
          <InputBox onchange={(e) =>{
            setEmail(e.target.value)
          }} title={"Email"} placeholder={"johndeo@example.com"}></InputBox>
          <InputBox onchange={(e)=>{
            setPassword(e.target.value)
          }} title={"Password"} placeholder={""}></InputBox>
          <Button onclick={async() =>{
                const responce = await axios.post("https://payment-app-u9a0.onrender.com/api/v1/user/signup",{
                    username:email,
                    password,
                    firstName:first,
                    lastName:last,
                
                })
                localStorage.setItem("token",responce.data.token)
                alert("account created successfully!! Welcome "+first)
                navigate("/dashboard")
          }} title={"Sign up"}  detail={"Already have an account?"}  link={"Login"} to={"/signin"}></Button>
      </div>
    </div>
  );
}