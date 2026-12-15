import React from 'react'
import { Bookmark } from 'lucide-react'

const Card =(props) => {
  return (
      <div className="card">
        <div className="top">
          <img src={props.logo} alt="Card Image" />
          <button>Save Me. <Bookmark /> </button>
        </div>

        <div className="middle">
          <h3>{props.company} <span>{props.date}</span></h3>
          <h2>{props.post}</h2>
          <div className="tags">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>

        <div className="bottom"> 
          <div>
          <h3>{props.pay}</h3>
          <p>{props.location}</p> 
          </div>
          <button>Apply Now</button>  

        </div>

      </div>
    
  )
}

export default Card
