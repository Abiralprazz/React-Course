import { useState } from "react"

export default function UpdateStateObj(){
    const [data,setData]=useState(
        {
            name:"Ram",
            address: {
                district:"Kathmandu",
                country:"Nepal"
            }
        }
    )
    const handleName=(valuee)=>{
        data.name=valuee;
        setData({...data});
    }
    const handleDistrict=(district)=>{
        data.address.district=district;
        setData({...data,address:{...data.address,district}})
    }
    return(
        <div>
            <input type="text" onChange={(event)=>handleName(event.target.value)} placeholder="Update name"/>
            <input type="text" onChange={(event)=>handleDistrict(event.target.value)} placeholder="Update city"/>
            <h2>{data.name}</h2>
            <h2>{data.address.district}</h2>
        </div>
    )
}