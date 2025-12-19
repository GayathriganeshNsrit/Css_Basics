/* REACT CODE FOR Inline Css
1. To perform the different css properties, we give the style attribute to the respective tag.
2. In react we need to give {{}} to mention the properties. It takes the properties in this format
-->{properties:value}--> It takes it as an Object
3. {}-->first brackets is for represent that we are writing the javascript code
4. {{}}-->Inside the curly brackets represent the Object. so we can provide the property:value 
5. value is placed inside the double code
6. border can be given as border: size style-of-the-border color  
7. In the Inline css, to add additional properties we use "COMMA(,)" not the "SEMICOLON(;)"
8. In paddingBottom: 20px means it gives the distance between the border and content
9. paddingTop,paddingLeft,paddingRight works the same as paddingBottom 
10. Styling can be given like this inside the tag itself:
<h1 style={{border:"2px solid red",paddingBottom: "20px",paddingTop:"40px",paddingRight: "30px",paddingLeft:"40px"}}>Padding</h1> 
11. Another way of doing the styling is: assigning the object to a variable in the line 23 and 
pass the variable in the h1 tag in the line 28. As it already in the form of object so dont need write another {} inside the style
*/

/* Inline jsx is loaded to the App.js where App.js is the single page application for the project. 
After importing the Inline.jsx into the App.js the Navbars are also shown up 
Reason: As the <NavComponent/> is outside the routes so it is rendered on the every page or route path of the application
the navbar always stays visible, because React Router does NOT control components placed outside <Routes>
*/
function Inline(){
    const h1style={border:"2px solid red",paddingBottom: "20px",paddingTop:"40px",paddingRight: "30px",paddingLeft:"40px"}
return(
    <div>
        <h1>Inline CSS</h1>
        {/*Direct Styling */}
        <h1 style={{border:"2px solid red",paddingBottom: "20px",paddingTop:"40px",paddingRight: "30px",paddingLeft:"40px"}}>Padding</h1> 
        {/*Hybrid Styling */}
        <h1 style={h1style}>Padding</h1>
    </div>
);
}
export default Inline;