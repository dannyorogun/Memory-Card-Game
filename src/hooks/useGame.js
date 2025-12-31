import { useEffect, useState } from "react"

export default function useGame({card_reader}) {
      const [ cards, setCards] = useState([])
      const [ flippedCards, setflippedCards] = useState([])
      const [ matchedCards, setmatchedCards] = useState([])
      const [ moves, setMoves] = useState(0)
      const [ scores, setScore] =  useState(0)
      const [isLocked, setIsLocked] = useState(false)
    
      function shuffleArray(array) {
      const shuffled = [...array] 
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
      return shuffled
    }
    
    
      function initializeGame(){
        const shuffleCards = shuffleArray(card_reader)
    
        const finalGame = 
          shuffleCards.map((value, index) => (
            {
              id : index,
              value,
              is_Flipped : false,
              is_Matched : false
            }
          ))
    
        setCards(finalGame)
        setMoves(0)
        setScore(0)
        setIsLocked(false)
        setflippedCards([])
        setmatchedCards([])
        }
        
      useEffect(() => {
        initializeGame()
      }, [])
    
      function handleCardClick(card){
        if(card.is_Flipped || card.is_Matched || isLocked || flippedCards.length === 2){
          return
        }
    
        const newCards = cards.map((c) => {
          if(c.id === card.id) {
            return{...c, is_Flipped : true}
          } else {
            return c
          }
        })
    
        setCards(newCards)
    
        const updatedFlippedCards = [...flippedCards, card.id]
        setflippedCards(updatedFlippedCards)
    
        if(flippedCards.length === 1){
          setIsLocked(true)
          const firstCard = cards[flippedCards[0]]
          
          if( firstCard.value === card.value) {
            setScore((prev) => prev + 1)
            setTimeout(() => {
            setmatchedCards((prev) => [...prev, firstCard.id, card.id])
      
            setCards((prev) => prev.map((c) => {
              if(c.id === card.id || c.id === firstCard.id)  {
              return{...c, is_Matched : true}
              } else {
              return c
            } }))
            setflippedCards([])
            setIsLocked(false)
    
            }, 500)
           
    
          } else {
            setTimeout(() => {
              const flippedBackCards = newCards.map((c) => {
              if (updatedFlippedCards.includes(c.id) || c.id === card.id) {
                return {...c, is_Flipped : false }
              } else {
                return c
              }
            })
            setCards(flippedBackCards)
            setflippedCards([])
            setIsLocked(false)
          }, 1000)
    
          }
        }
        setMoves((prev) => prev + 1 )
    
      }
      const GameWon = matchedCards.length === cards.length
    return {
        moves, cards, scores, GameWon, handleCardClick, initializeGame
    }
}