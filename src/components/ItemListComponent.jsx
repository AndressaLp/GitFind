function ItemListComponent({title, description}){
    return(
        <div className="mt-6">
            <strong className="text-[#539BF5] text-2xl max-md:text-xl">{title}</strong>
            <p className="text-[#999999] text-xs my-6 max-md:my-4">{description}</p>
            <hr className="text-[#E5E5E533]"/>
        </div>
    )
}

export default ItemListComponent