import { useState } from 'react';
import '../style/avatar.css';
import axios from 'axios'

function Avatar(){


    const [seed,setseed]=useState('wgln')
    const handleurl =()=>{

      const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('')
      let newSeed =Array.from({length:Math.floor(Math.random()*10)},()=>{
            const word = alphabet[Math.floor(Math.random()*alphabet.length)]
            return word
         }).join('')
        setseed(newSeed)  
    }


    const dawnload = ()=>{
        axios(`https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}`)
        
        .then((resp=>{
           let fakeUrl =  window.URL.createObjectURL(new Blob([resp.data]))
            let a = document.createElement('a');
            a.href = fakeUrl;
            a.download = `${seed}.svg`
            document.body.appendChild(a)
            a.click()
            setTimeout(function(){
                window.URL.revokeObjectURL(a)
            })
        }))
        .catch(faild=>console.log(`error ${faild}`))
   
    }
    return (
        <div className="container">
            <h1>Avatar random generator</h1>
            <main>
             <article>
                   <div className="img">
                    <img src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}&scale=70`} alt="avatar" />
                   </div>
                <button onClick={handleurl}>Next</button>
                <button onClick={dawnload}>Download</button>
             </article>
            </main>

        </div>
    )

}






export default Avatar;