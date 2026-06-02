import { useState } from "react"

export default function DerivedState(){
    const [users,setUsers]=useState([])
    const [user,setUser]=useState("")
    const handleAddUsers=()=>{
        setUsers([...users,user])

    }

    const total=users.length;
    const last=users[users.length-1];
    const unique=[...new Set(users)].length;
    return(
        <div>
            <h1>Total User: {total}</h1>
            <h1>Last User: {last}</h1>
            <h1>Unique Total User: {unique}</h1>
            <input type="text" onChange={(event)=>setUser(event.target.value)} placeholder="add new user" />
            <button onClick={handleAddUsers}>Add User</button>

            {
                users.map((item,index)=>(
                    <h2 key={index}>
                        {item}
                    </h2>
                ))
            }

        </div>
    )
} 