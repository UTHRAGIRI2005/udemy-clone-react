import banner from "../assets/images/sale-image.jpg"

function Saleimages(){
    return(
        <div class="sale-image">
        <img src={banner} alt="Banner"></img>
        <div class="sale-image__offer-box">
            <h2>Udemy Flash Sale! 24 hours to save.</h2>
            <p>Get the top Courses for just 499. Just one day to save but a lifetime to learn</p>
        </div>
    </div>

    )
}

export default Saleimages