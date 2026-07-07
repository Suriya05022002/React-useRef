import { useEffect, useState, useContext, useRef } from "react";
import { datasContext } from "./Home";

function Counter(){
    const[count,setCount] = useState(0);

    let refCount= useRef(0);

    const dataa = useContext (datasContext);
    function increment()
    {
      
         setCount (count+1);
         refCount.current++;
         console.log("Count"+ count);
         console.log("refCount"+ refCount.current)
          
    }
         useEffect ( ()=> {
            // console.log(count);
         },[]);

         return(
            <>
            <h1>{dataa}</h1>
            <h2 className="m-5">{count}</h2>
            <button className="m-5 btn btn-primary" onClick={increment}>UP</button>
            <button className="btn btn-secondary" onClick={()=>{setCount(refCount.current)}} >Update</button>
            
            </>
         );
        
    }
export default Counter