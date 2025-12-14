/*
Here we need navigate from the classcomponent to functioncomponent using "NavLink"
We directly give the navlink tag with any text 
In the line 13: Inside navlink, We use to parameter: as counter is an empty path so given '/'  
*/
import React from 'react';
import { NavLink } from 'react-router-dom';
class ClassComponent extends React.Component{
    render(){
        return(
            <div>
                <h1>This is Class Component</h1>
                <NavLink to='/'>Navigation Link</NavLink>
            </div>
        );
    }
}
export default ClassComponent