import saleimage from "../assets/images/sale-img.jpg";

//Saleimg components
function Saleimg(){
  return(
    <div>
      <div class="sale-image">
        <img src={saleimage} alt=""></img>
        <div class="notification">
            <h1>Udemy Flash sale! 24 hours to save</h1>
            <p>Get the top Courses for just 499 Just one day to save but a lifetime to learn</p>
        </div>
    </div>
    </div>
    
    
  )
}
export default Saleimg