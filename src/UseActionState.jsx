import { useActionState } from "react"

export default function UserForm() {
    
    const handleSubmit = async (previousData, formData) => {
        let name = formData.get('name')
        let password = formData.get('password');
        await new Promise(res => setTimeout(res, 2000));
        console.log("handleSubmit called", name, password);
        if(name && password){
            return {message:'Data Submitted'}
        }else{
            return {error:'Fail to Submit.Enter proper data'}
        }
    }

    const [data, action, pending] = useActionState(handleSubmit, undefined);
    return (
        <div>
            <form action={action}>
                <input type="text" name="name" placeholder="Enter name" /> <br />
                <input type="password" name="password" placeholder="Enter password" /><br />
                <button disabled={pending}>Submit</button><br />
                {
                    data?.error && <span style={{color:"red"}}>{data?.error}</span>
                }
                {
                    data?.message && <span style={{color:"green"}}>{data?.message}</span>
                }
            </form>
        </div>
    )
}