   import {useNavigate}from 'react-router-dom'
    
const Abouts=({imgage,name,button})=>{
    const navigate=useNavigate()
    const handleOnclick=()=>{
      navigate('/hotels')
    }
    return(
        <>
        <div className='smallContainer' >
            <img src={imgage} alt="" />
            <h1>{name}</h1>
            
            <button  onClick={handleOnclick}>{button}</button>
        </div>
        </>
    )

}
export default Abouts