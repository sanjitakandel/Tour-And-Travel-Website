import React from 'react'
import Abouts from './AboutDetails'

import "./About.css"
function About() {
  return (
    <div>
      <section className='mainContainer'>
        <h1 >Hotels For Comfort</h1>
          <div  className='details'>
            <Abouts 
            imgage="./hotelbali.jpg"
            name="Capella Ubud"
            
            button="Hotels in Bali"

            />
            <Abouts
            imgage="./hotelinfrance.jpg"
                name="Hotel Negresco"
                button="Hotels in France"
            />
            <Abouts
             imgage="./switzerlandhotel.jpg"
             name="Widder Hotel"
             button=" Hotels in Switzerland"
            />
          </div>
      </section>
     
         
    </div>
  )
}

export default About