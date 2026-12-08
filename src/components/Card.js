import { AiFillStar } from "react-icons/ai"
import { BsFillBagHeartFill } from "react-icons/bs"

function Card() {
    return (
        <section className="card">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" alt="Shoe" className="card-img" />
            <div className="card-details">
                <h3 className="card-title">Shoe</h3>
                <section className="card-reviews">
                    <AiFillStar className="ratings-star" />
                    <AiFillStar className="ratings-star" />
                    <AiFillStar className="ratings-star" />
                    <AiFillStar className="ratings-star" />

                    <span className="total-reviews">4</span>
                </section>


                <section className="card-price">
                    <div className="price">

                        <del>$300</del> 200
                    </div>
                    <div className="bag">
                        <BsFillBagHeartFill className="bag-icon" />
                    </div>


                </section>
            </div>
        </section>
    )
}

export default Card