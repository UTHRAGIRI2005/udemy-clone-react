import c5 from "../assets/images/5.webp"
import c6 from "../assets/images/6.webp"
import c7 from "../assets/images/7.webp"
import c8 from "../assets/images/8.jpg"
import c9 from "../assets/images/9.jpeg"
import c10 from "../assets/images/10.jpeg"
import c11 from "../assets/images/11.jpeg"
import c12 from "../assets/images/12.png"



function Mostpopular() {
    return (
        <div class="most-popular">
            <h1>Most Popular</h1>
            <p>Pick the best fit</p>
            <div class="most-popular__container">
                <div class="most-popular__container__card">
                    <img src={c5} alt="c5" />
                        <h3>Artificial Intelligence</h3>
                        <p>HR Naveen</p>
                        <p>5.0⭐⭐⭐⭐⭐</p>
                        <p><b>₹99,999</b> <s> ₹1,49,999</s></p>
                </div>
                <div class="most-popular__container__card">
                    <img src={c6} alt="c6" />
                        <h3>Machine Learning</h3>
                        <p>Tutor Joes Standly</p>
                        <p>5.5⭐⭐⭐⭐⭐</p>
                        <p><b>₹69,999</b> <s> ₹99,999</s></p>
                </div>
                <div class="most-popular__container__card">
                    <img src={c7} alt="c7" />
                        <h3>Mobile App Development</h3>
                        <p>Vasu dev</p>
                        <p>5.0⭐⭐⭐⭐⭐</p>
                        <p><b>₹79,999</b> <s> ₹1,19,999</s></p>
                </div>
                <div class="most-popular__container__card">
                    <img src={c8} alt="c8" />
                        <h3>Docker Desktop</h3>
                        <p>Gopi and Sudhakar</p>
                        <p>5.0⭐⭐⭐⭐⭐</p>
                        <p><b>₹49,999</b> <s> ₹89,999</s></p>
                </div>

            </div>
            <div class="most-popular__container" style={{marginTop: "20px"}}>
                <div class="most-popular__container__card" style={{margin: "5px"}}>
                    <img src={c9} alt="c9" />
                        <h3>Microsoft Excel</h3>
                        <p>Endless Knowledge</p>
                        <p>5.0⭐⭐⭐⭐⭐</p>
                        <p><b>₹99,999</b> <s> ₹1,49,999</s></p>
                </div>
                <div class="most-popular__container__card">
                    <img src={c10} alt="c10" />
                        <h3>Power Bi</h3>
                        <p>Endless Knowledge</p>
                        <p>5.5⭐⭐⭐⭐⭐</p>
                        <p><b>₹69,999</b> <s> ₹99,999</s></p>
                </div>
                <div class="most-popular__container__card">
                    <img src={c11} alt="c11" />
                        <h3>Data Science</h3>
                        <p>Vishnu Prasath</p>
                        <p>5.0⭐⭐⭐⭐⭐</p>
                        <p><b>₹79,999</b> <s> ₹1,19,999</s></p>
                </div>
                <div class="most-popular__container__card">
                    <img src={c12} alt="c12" />
                        <h3>Python Django</h3>
                        <p>Tutor Joes</p>
                        <p>5.0⭐⭐⭐⭐⭐</p>
                        <p><b>₹49,999</b> <s> ₹89,999</s></p>
                </div>
            </div>
        </div>
    )
}

export default Mostpopular