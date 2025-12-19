/* REACT CODE FOR EXTERNAL CSS 
1. For external css, we need create css file seperately but in the same folder of jsx file
2. When two files are in the same folder, then no need to give complete path. 
3. When it is for different files, we need to give the complete path. 
4. In external.css file, if we make the margin as 0 then there will be no space between the h2 and h3 tag
5. Margin creates the distance between the contents. we can give the top,bottom,left and right margin 
6. Margin: 10px 20px 30px 40px; 10px-->margin-top, 20px-->margin-right, 30px-->margin-bottom, 40px-->margin-left 
either we can give in the single line or specify serperately such as margin-top:10px, margin-bottom:20px, ......
7. It same for padding too padding-top, padding-bottom,padding-left,padding-right 
*/
import './external.css';
function external(){
    return(
        <div>
            <h1>External CSS</h1>
            <h2 className='External'>External Styling</h2>
            <h3 className='Margin'>Margin Styling</h3>
        </div>
    );
}
export default external;