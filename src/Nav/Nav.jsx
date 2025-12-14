/* Creating a navigation bars it can be any bar top, side, left or right it changes based on css 
   Most widely using the NavLink 
*/
import { NavLink } from "react-router-dom";
function Nav(){
return(
    <div>
        <NavLink to='/'>Counter</NavLink><br/>
        <NavLink to='/classcomponent'>Class Component</NavLink><br/>
        <NavLink to='/functionComponent'>Function Component</NavLink>
    </div>
); // semi-colon is a good practice
}
export default Nav;