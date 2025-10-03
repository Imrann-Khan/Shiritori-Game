import React, { useEffect, useState } from 'react'
import UserCard from './UserCard'

const PlayerCard = ({player, score, setPlayerScore, words, setWords, isTurn, 
    setIsTurn, allWord, setAllWord }) => {

    const [value, setValue] = useState("");
    const [error, setError] = useState("");

    const [time, setTime ]= useState(20);

    const [lastChar, setLastChar] = useState(null);


    const addWords = async () =>{

        if(value.length < 4){
            setError("word length must be minimum 4 letters");
            return;
        }

        if(allWord?.length > 0){
            console.log(allWord);
            for(let key in allWord){
                setLastChar(key[key.length - 1]);
            }
            if(lastChar!=value[0]){
                setError(`Must be start with last character of previous word`);
                return;
            }
        }

        setError("");

        try {
            const response = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+value);
            if(response.status==200){
                if(value.trim()!==""){
                    const temp = value.trim();
                    setWords([...words, temp]);
                    setAllWord([...allWord, temp]);
                    setValue("");
                }
                console.log(words);
                setPlayerScore((score)=>score-time);
            }
            else if(response.status==404) {
                setError("Word doesn't exist. Try again.")
            }
        } catch (err) {
            console.log(err);
        }
    }

    const handleChangeWord = (e) =>{
        setValue(e.target.value);
    }

    useEffect(()=>{
        const interval = setInterval(()=> {
            setTime((prevTime)=>prevTime - 1);
        },1000);
        return () => clearInterval(interval);
    }, [isTurn])

  return (
    <div>
        <div className='flex flex-col items-center'>
            <UserCard player={player}/>
            <div className='flex flex-col border rounded-md p-3 bg-slate-600'>
                <div className='flex justify-between'>
                    <label className='p-3 text-2xl border bg-amber-50'>Score: {score}</label>
                    <span className='w-8 bg-white'>{time}</span>
                </div>
                <input className='p-2 border bg-amber-200'
                 type='text' value={value} 
                 onChange={handleChangeWord}
                 placeholder={lastChar} />
                <button className='border bg-white cursor-pointer hover:scale-103'
                onClick={addWords}
                >Next</button>
            </div>
        </div>
        {error && (
            <div className='text-sm text-red-600'>{error}</div>
        )}
        {words?.length > 0 && (
            <div className='bg-slate-800 p-2  flex flex-col items-center'>
                {words.map((w, index)=>(
                    <span key={index} className='bg-white text-center text-md text-black border'>
                        {w}
                    </span>
                ))}
            </div>
        )}
    </div>
  )
}

export default PlayerCard
