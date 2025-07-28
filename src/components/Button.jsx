import "../styles/button.css"

function Button({name, bg}) {
    return <>
        <button style={{border:"none", color:"white", backgroundColor:bg}} className="btn">{name}</button>
    </>
}

export default Button;