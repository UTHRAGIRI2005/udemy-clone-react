import Navbar from "./component/navbar"
import Categories from "./component/categories"
import Saleimages from "./component/sale-images"
import Recommend from "./component/recommend"
import Topics from "./component/topics"
import Mostpopular from "./component/mostpopular"
import Footer from "./component/footer"




function App(){
    return(
        <div>
            <Navbar></Navbar>
            <Categories></Categories>
            <Saleimages></Saleimages>
            <Recommend></Recommend>
            <Topics></Topics>
            <Mostpopular></Mostpopular>
            <Footer></Footer>
        </div>
    )
}

export default App