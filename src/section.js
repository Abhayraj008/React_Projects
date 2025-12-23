// In this file we will create the card . 
import arr from "./arr"
function Card(props){
      return(
        <div className="card">
            <img className="card-img" src={props.image}/>
        <div className="card-body">
        <h1 className="pname">{props.name}</h1>
        <h1>discount: {props.discount}</h1>
        <h1>Price: {props.price}</h1>
        <h1>Shop Now</h1>
         </div>
         </div>
      )
}
export default Card;