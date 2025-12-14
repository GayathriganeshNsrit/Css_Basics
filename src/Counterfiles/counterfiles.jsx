/* MOVING FROM ONE PAGE(COUNTER) ANOTHER PAGE(CLASSCOMPONENT) USING LINK TAG*/
import {Link} from 'react-router-dom';
import { useState } from "react";
function CounterFiles(){
    const [num,setNum]=useState(0);
    return(
        <div>
            <h1>Counter File</h1>
            <h1>{num}</h1>
        <button onClick={()=>{
                setNum(num+1);
            }}>Increment</button>
            <button onClick={()=>{
                setNum(num-1);
            }}>Decrement</button><br/>
            <Link to='/classcomponent'>Class Component</Link><br/>
            <Link to='/functioncomponent'>Function Component</Link>
        </div>
    );
} 
export default CounterFiles;