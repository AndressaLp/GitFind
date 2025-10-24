function InputComponent({placeholder, value, onChange}){
    return(
        <input className="rounded-full text-white border border-[#999999] bg-transparent text-lg p-[7px_14px] mr-3 w-3/5 max-md:max-w-60 max-md:min-w-48" placeholder={placeholder} value={value} onChange={onChange}/>
    )
}

export default InputComponent