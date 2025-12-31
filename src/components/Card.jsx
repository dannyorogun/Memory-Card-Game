export default function Card({card, onClick}){
    return (
        <div className={`card ${card.is_Flipped ? 'flipped' : ''}
                            ${card.is_Matched ? 'matched' : ''}
        
        `} onClick={() => onClick(card)}>
            <div className="card-front">
                ?
            </div>
            <div className="card-back">
                {card.value}
            </div>

        </div>
    )
}