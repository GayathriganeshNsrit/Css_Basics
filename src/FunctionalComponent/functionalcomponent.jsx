// Creating a button to navigate from the functional component to class component 
/*
To perform "BUTTON CLICK" we use "USENAVIGATE"
useNavigate is an in-built function in the react-router-dom which navigates to the specified path 
{useNavigate} used in the curly brackets by using only single function 
not all the functions present in the react-route-dom. 
If we import like this 
import refer from "react-router-dom" -->
It includes all functions from the react-router-dom which increases the workload in the page

In the line.no: 23 useNavigate is function is given to a function navigate so that the tool moves to another route.
Directly we can mention navigate() in js but we have the html inside the return 
so we use navigate() inside a anoymous function inside the onClick parameter of button tag
why anoymous function inside the onclick?
 --> To use an function of js function we need pass the function in the anoymous tag. 
 line no: 27 whenever the button is clicked then anoymous function is called and then it is linked to the navigate 
 line no: 27 Inside the navigate()--> we give our required path along with the forward slash
 By clicking on the Navigate Button, the page 
 functioncomponent changes to classcomponent, and the path also changes localhost:3000/classcomponent  
*/
import { useNavigate } from "react-router-dom";
function FunctionalComponent(){
    const navigate=useNavigate(); 
    return(
        <div>
            <h1>This is a functional component file</h1>
            <button onClick={()=>{navigate('/classcomponent')}}>Navigate Button</button>
        </div>
    );
}
export default FunctionalComponent;