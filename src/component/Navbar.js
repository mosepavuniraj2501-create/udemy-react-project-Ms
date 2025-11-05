

// Navbar components
function Navbar(){
  return(
    <div>
      <div class="navbor">
            <div class="navbor__s1">
                <h1 class="navbor__s1__title">Udemy</h1>
            </div>
            <div class="navbor__s2">
                <i class="fa-solid fa-magnifying-glass" style={{ color: "#000000" }}></i>
                <input placeHolder="Search for anything here, Business, Art..."></input>
            </div>
            <div class="navbor__s3">
                <p>Courses</p>
                <div class="learn">
                    <p>My Learning</p>
                    <p class="popup">You did not purchese anything yet</p>
                </div>

                <i class="fa-solid fa-cart-shopping" style={{color: "#000000"}}></i>
                <i class="fa-solid fa-bell" style={{color: "#000000"}}></i>
                <i class="fa-solid fa-user" style={{color: "#010204"}}></i>
            </div>
            <div class="navbor__s4  ">
                <i class="fa-solid fa-bars" style={{color: "#010204"}}></i>
            </div>
        </div>


    </div>


  )
}

export default Navbar