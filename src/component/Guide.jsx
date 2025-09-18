import React from "react";
import guide from "./GiudeDetails";
import "./Guide.css";
function Guide() {
  return (
    <div>
      <h1
     
      >Best Place to Visit</h1>
      <h2
      
      >
        <br />
        If you're unsure of where to visit in France,Bali,Switzerland check out
        our guide to some of the best places to visit in this beautiful
        <br />
        Central Asian country!
      </h2>
      <h3
       
      >
        An increasingly popular travel destination, Uzbekistan is home to some
        of the Islamic world's most stunning architecture, truly epic
        landscapes, and plenty of reminders of the country's short-lived tenure
        as part of the Soviet Union. Uzbekistan has become a much more
        accessible travel destination.
        <br />
        Uzbekistan is a relatively small country, and each of these places is
        quite accessible with a one or two week itinerary. Without further ado,
        let's take a look at some of the best places to visit in Uzbekistan If
        you're not sure where to visit in Uzbekistan, check out our guide to
        some of the best places to visit in this beautiful Central Asian
        country! Uzbekistan is an increasingly popular travel destination and is
        home to some of the Islamic world's most stunning architecture, some
        pretty epic landscapes, and a fair amount of reminders of its brief
        tenure as part of the Soviet Union. With the visa process now very
        simple and bank exchange rates in line with black market rates,
        Uzbekistan has become a much more affordable travel destination.
        <br />
        Without further ado, let's take a look at some of the best places to
        visit in Uzbekistan. Tashkent The capital of Uzbekistan is the largest
        city in Central Asia. A sprawling metropolis of nearly 2.5 million
        people, it is here that Tashkent's Soviet past is most evident. The area
        around Amir Timur Square and the Navoi Theatre is home to many
        Soviet-style buildings. For most travelers, Tashkent is the first stop
      </h3>
      <ul className="guideContainer">
        {guide.map((guides) => (
          <li className="guide-info" key={guides.id}>
            <img src={guides.Image} alt="" />
            <p>{guides.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Guide;
