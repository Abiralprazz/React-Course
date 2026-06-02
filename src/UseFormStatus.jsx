import { useFormStatus } from "react-dom";

export default function SumbitPending(){
    const handleSubmit=async ()=>{
        await new Promise(res=>setTimeout(res,2000));
        console.log("submit");
    }
    const CustomerForm =()=>{
        const {pending}=useFormStatus();
        console.log(pending);
        return(
            <div>
                 <input type="text" placeholder="Enter your username"/><br />
                <input type="password" placeholder="Enter your password"/><br />
                <button disabled={pending}>{pending?'Submitting...':'Submit'}</button>
            </div>
        )
    }
    return(
        <div>
            <form action={handleSubmit}>
                <CustomerForm />
            </form>
        </div>
    )
}