const DestinationCard=({image,title,description})=>{
    return(
        <>
        
            <div className="usecard">
                <img src={image} alt="" />
                <h1>{title}</h1>
                <p>{description}</p>

            </div>
           
         
        </>
    )
}
export default DestinationCard;