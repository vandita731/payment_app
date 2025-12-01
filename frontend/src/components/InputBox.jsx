export default function InputBox({title,placeholder , onchange}){
    return(
        <div>
            <div className="font-medium mb-2">{title}</div>
            <input onChange={onchange} className="w-full px-4 py-2 rounded-xl border border-gray-200  bg-gray-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent" type="text" placeholder={placeholder} />
        </div>
    )
}