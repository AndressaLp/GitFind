function ButtonComponent({text, onClick}){
    return(
        <button className="rounded-full border border-[#999999] bg-[#2D333B] text-lg p-[7px_14px] w-1/4 max-md:w-24 text-[#999999] cursor-pointer hover:bg-[#2d333bb9]" onClick={onClick}>{text}</button>
    )
}

export default ButtonComponent