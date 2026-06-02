import { useState } from "react"

export default function UpdateArray() {
    const [data, setData] = useState(["Ram", "Shyam", "Hari"]);
    const [dataDetails, setDataDetails] = useState([
        { name: "Ram", age: "18" },
        { name: "Shyam", age: "20" },
        { name: "Hari", age: "19" }
    ])
    const handleUser = (name) => {
        data[data.length - 1] = name;
        setData([...data])
    }
    const handleAge = (age) => {
        dataDetails[dataDetails.length - 1].age = age;
        setDataDetails([...dataDetails])
    }
    return (
        <div>
            <input type="text" onChange={(event) => handleUser(event.target.value)} placeholder="Enter last user" />
            {
                data.map((item, index) => (
                    <h1 key={index}>{item}</h1>
                ))
            }
            <hr />
            <input type="text" onChange={(event) => handleAge(event.target.value)} placeholder="Enter user last age" />

            {
                dataDetails.map((item, index) => (
                    <h1 key={index}>{item.name}, {item.age}</h1>
                ))
            }
        </div>
    )
}