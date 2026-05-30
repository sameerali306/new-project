

function Card2({icon ,amount, paragraph,style}) {
    return (
        <div className="small-card">
             <div className="card2-container " style={style}>
            <span>{icon}</span>
            <h1>{amount}</h1>
            <p>{paragraph}</p>

        </div>
        </div>
    )
}

export default Card2
