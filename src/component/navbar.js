function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar__s1">
        <h1 className="navbar__s1__title">Udemy</h1>
      </div>
      <i id="menu" class="fa-solid fa-bars" style={{ color: " #000000" }}></i>
      
      <div class="navbar__s2">
            <i class="fa-solid fa-magnifying-glass" style={{color: "#000000;"}}></i>
            <input type="text" placeholder="Search Anything for Yet...!" />
        </div>


        <div class="navbar__s3">
            <p>Courses</p>
            <div class="my-learn">
                <p>My Learning</p>
                <div class="popupbox">
                    <p> You Did Not Purchase Anything Yet...</p>
                </div>
            </div>

            <i class="fa-solid fa-cart-shopping" style={{color: " #000000;"}}></i>
            <i class="fa-solid fa-bell" style={{color: " #000000;"}}></i>
            <i class="fa-solid fa-user" style={{color: " #000000;"}}></i>
        </div>
   
   
   
    </div>

    
  )
}
 export default Navbar