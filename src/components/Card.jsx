import "../styles/card.css";

function Card({image,age,name}) {
    return (
        <div className="card__container">
            <div className="child1">
                <div className="newChild">
               <div className="absNew">New</div>
                </div>
            </div>
            <div className="child2">
                Arrival
            </div>
            {/* Image container */}
            <div className="image__container">
                <img src={image} alt="" />
            </div>
            {/* Personal Information */}
            <div className="">
                <div className="">
                Name : {name}
                </div>
                <div className="">
                age : {age}
                </div>
            </div>
        </div>
    )
}

export default Card;