import React from 'react'
import'./Home.css'
import { Link } from 'react-router-dom'
 import DestinationCard from './DestinationCard'
const Home=()=> {
  return (
    <div >
      <section className='hero'>
        <h1>Explore the world with Us 🌍</h1>
        <p> Your journey begins here. Find the best tour destinations & guiders 
          and explore the world
        </p>
        <Link to="/tours">
         <button>See Packages</button>
        </Link>
       
      </section>
      <section className='Section1'>
        <h2>Popular Destinations</h2>
        <div className='destinationlist'>
          <DestinationCard 
           image="./bali.jpg"
           title="Bali,Indonesia"
           description="Indonesia's main tourist destination"
          />
       <DestinationCard
       image="./france.jpg"
       title="Paris,France"
       description=" the streets of Paris overflow with culture, art, beauty, and history."
       />
       <DestinationCard 
        image="./Switzerland.jpg"
        title="Switzerland,Bern"
        description="Switzerland is a mountainous Central European country"
       />
        </div>
      </section>
      <section className='section2'>
        <h3 >
          Why to Travel With us?
        </h3>
        <div className="cards">
          <div className="card">✈️ Flight & Hotel Packages</div>
          <div className="card">🗺️ Expert Local Guides</div>
          <div className="card">💰 Best Price Guarantee</div>
        </div>
      </section>
    </div>
  )
}

export default Home