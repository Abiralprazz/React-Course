import { useState } from "react"
import AddUser from "./LiftingStateUp1_42"
import DisplayUser from "./LiftingStateUp2_42";
import UpdateStateObj from "./UpdateObjectInState";
import UpdateArray from "./UpdateArrayInState";
import UserForm from "./UseActionState";



function App() {
    const [user, setUser] = useState();

    return (
        <div>
            <UserForm />
        </div>
    )
}
export default App