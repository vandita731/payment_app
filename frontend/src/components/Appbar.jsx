import axios from "axios";
import { useEffect, useState } from "react";

export default function Appbar() {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");
    const [balance, setBalance] = useState(0);
    const [open, setOpen] = useState(false);   // ⭐ for popup

    useEffect(() => {
        async function fetchUser() {
            const response = await axios.get(
                "https://payment-app-u9a0.onrender.com/api/v1/user/me",
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            );

            setFirstName(response.data.firstName);
            setLastName(response.data.lastName);
            setUsername(response.data.username);
            setBalance(Math.floor(response.data.balance));
        }
        fetchUser();
    }, []);

    const initial = firstName ? firstName[0].toUpperCase() : "U";

    return (
        <>
            {/* NAVBAR */}
            <div className="shadow h-14 flex justify-between bg-gray-300 p-3">
                <div className="text-2xl font-medium">Payments App</div>

                <div className="flex items-center gap-3">

                    <span>Hello</span>

                    <button
                        onClick={() => setOpen(true)}       // ⭐ Open popup
                        className="h-10 w-10 rounded-full bg-gray-200 flex 
                        items-center justify-center text-lg font-semibold cursor-pointer"
                    >
                        {initial}
                    </button>
                </div>
            </div>

            {/* POPUP MODAL */}
            {open && (
                <div className="fixed inset-0 bg-gray-100 bg-opacity-40 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-xl shadow-lg w-80">

                        <h2 className="text-xl font-semibold mb-4 text-center">Your Profile</h2>

                        <p><strong>Name:</strong> {firstName} {lastName}</p>
                        <p><strong>Email:</strong> {username}</p>
                        <p><strong>Balance:</strong> ₹{balance}</p>

                        <button
                            onClick={() => setOpen(false)}   // ⭐ Close popup
                            className="mt-5 w-full bg-black text-white py-2 rounded-lg"
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}
        </>
    );
}
