import { useTransition } from "react"

export default function ButtonLoading(){
    const [pending,startTransition]=useTransition();
    const handleSubmit=()=>{
        startTransition(async()=>{
           await new Promise(res=>setTimeout(res,2000))
        })
    }
    return(
        <div>
            <h1>useTransition hook</h1>
            {
                pending? <img style={{width:"20px"}} src="https://imgs.search.brave.com/W-GWWiX98YkHRhePzGk09tZ0vFRv6XYnBsIFKovgbo8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YTIuZ2lwaHkuY29t/L21lZGlhL3YxLlky/bGtQVGM1TUdJM05q/RXhiWGxwZHpFd05q/aDFiV0ppY0hWck1E/SmlhRzR4ZVhGM1pE/TTRaM2RwYm14cVpH/ZHJiV0kzTkNabGNE/MTJNVjluYVdaelgz/TmxZWEpqYUNaamRE/MW4vMTdtTkNjS1Ux/bUpscmJYb2RvL2dp/cGh5LmdpZg.gif" alt="" />
                :null
            }
            <button disabled={pending} onClick={handleSubmit}>Submit</button>
        </div>
    )
} 