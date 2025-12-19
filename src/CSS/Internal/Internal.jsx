/* REACT CODE FOR INTERNAL CSS
1. Inside the Internal Css, we perform the styling using classname in react but html we use in class
2. In the style tag, the first {}--> react code and inside the backticking(``) we have object ones

*/
function Internal(){
    return(
        <div>
            <style>
                {`
                .h2styling{
                    border: 2px solid green; 
                }
                .h3styling{
                    border: 2px solid green;
                    border-width: 20px;
                    border-style: ridge;
                    border-color: red;
                }    
                `}
            </style>
            <h1>Internal CSS</h1>
            <h2 className="h2styling">Internal Styling</h2>
            <h3 className="h3styling">H3 Styling</h3>
        </div>
    );
}
export default Internal;