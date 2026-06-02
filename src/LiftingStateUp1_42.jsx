export default function AddUser({setUser}){
    
    return(
        <div>
            <h1>Add User</h1>
            <input type="text" onChange={(event)=>setUser(event.target.value)} placeholder="Add user" />
            <hr />
        </div>
    )
}


// App.jsx 
// import { useState } from "react"
// import AddUser from "./LiftingStateUp1_42"
// import DisplayUser from "./LiftingStateUp2_42";



// function App() {
//     const [user, setUser] = useState();

//     return (
//         <div>
//             <AddUser setUser={setUser} />
//             <DisplayUser user={user} />
//         </div>
//     )
// }
// export default App