import { useRef } from "react"
import ForwardRef2 from "./ForwardRef2_41";

export default function ForwardRef1(){
    const inputRef=useRef(null);
    const inputHandler=()=>{
        inputRef.current.value=1000;
        inputRef.current.focus();
        inputRef.current.style.color='red'
    }
    return(
        <div>
            <ForwardRef2 ref={inputRef}/>
            <button onClick={inputHandler}>Update input field</button>
        </div>
    )
}