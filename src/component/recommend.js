import c1 from "../assets/images/c1.jpg"
import c2 from "../assets/images/c2.jpg"
import c3 from "../assets/images/c3.jpg"
import c4 from "../assets/images/c4.jpg"

function Recommend() {
    return (
        <div class="recommend">
            <h1 class="recommend__title">Recommended for you</h1>
            <p>Pick the best fit</p>
            <div class="recommend__container">

                <div class="course-card">
                    <img src={c1} alt="C1"></img>
                    <h3>Web Development</h3>
                    <p>Agnel John</p>
                    <p>4.9⭐⭐⭐⭐⭐</p>
                    <p><strong>₹36,000 </strong> <s>₹70,000</s></p>
                </div>

                <div class="course-card">
                    <img src={c2} alt="C2"></img>
                    <h3>JavaScript Master Class</h3>
                    <p>Akshya Ganesh</p>
                    <p>4.7⭐⭐⭐⭐⭐</p>
                    <p><strong>₹20,000 </strong> <s>₹40,000</s></p>
                </div>

                <div class="course-card">
                        <img src={c3} alt="C3"></img>
                        <h3>Photo Editing Bootcamp</h3>
                        <p>Vasuki</p>
                        <p>4.0⭐⭐⭐⭐</p>
                        <p><strong>₹25,000 </strong> <s>₹45,000</s></p>

                </div>

                <div class="course-card">
                <img src={c4} alt="C4"></img>
                <h3>UI & UX Design</h3>
                <p>Col Steel</p>
                <p>4.9⭐⭐⭐⭐⭐</p>
                <p><strong>₹31,000 </strong> <s>₹49,999</s></p>
            </div>

            </div>
        </div>
    )
}

export default Recommend