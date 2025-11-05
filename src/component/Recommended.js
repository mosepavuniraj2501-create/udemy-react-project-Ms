import img1 from "../assets/images/rec-imgj1.jfif";
import img2 from "../assets/images/rec-imgj2.jfif";
import img3 from "../assets/images/rec-img3.jfif";
import img4 from "../assets/images/rec-img4.jfif";

//Recommended components
function Recommended(){
  return(
    <div>
      <div class="recommended">
        <h1 class="recommended__title">Recommended For You</h1>
        <p>Pick the best fit</p>
        <div class="recommended__container">

            <div class="course-card">
                <img src={img1} alt=""></img>
                <h5>2025 Python Data Visaulisation Materclass</h5>
                <p>Col Steele</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>449 <del>1999</del></p>
            </div>
            <div class="course-card">
                <img src={img2} alt=""></img>
                <h5>Web Development Bootcamp 2025</h5>
                <p>Col Steele</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>449 <del>1999</del></p>
            </div>
            <div class="course-card">
                <img src={img3} alt=""></img>
                <h5>Basic to Advance Programming with EMC </h5>
                <p>Col Steele</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>449 <del>1999</del></p>
            </div>
            <div class="course-card">
                <img src={img4} alt=""></img>
                <h5>Master UI/UX Designing</h5>
                    <p>Col Steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
            </div>


        </div>

    </div>
    </div>
  )
}
export default Recommended