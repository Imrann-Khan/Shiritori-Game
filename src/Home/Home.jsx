import React, { useState } from 'react'
import PlayerCard from '../components/PlayerCard'

const Home = () => {

  const [ player1Score, setPlayer1Score ]= useState(120);
  const [ player2Score, setPlayer2Score ]= useState(120);
  const [isTurn, setIsTurn] = useState(false);
  const [wordsPlayer1, setWordsPlayer1] = useState([]);
  const [wordsPlayer2, setWordsPlayer2] = useState([]);
  const [allWord, setAllWord] = useState([]);


  return (
    <div className=''>
      <div className='items-center flex gap-10 p-10'>

            <PlayerCard player={1} score={player1Score} setPlayerScore={setPlayer1Score} 
            words={wordsPlayer1} setWords={setWordsPlayer1} isTurn={!isTurn} 
            setIsTurn={setIsTurn} allWord={allWord} setAllWord={setAllWord}/>

            <PlayerCard player={2} score={player2Score} setPlayerScore={setPlayer2Score} 
            words={wordsPlayer2} setWords={setWordsPlayer2} isTurn={!isTurn} 
            setIsTurn={setIsTurn} allWord={allWord} setAllWord={setAllWord} />
      </div>
    </div>
  )
}

export default Home
