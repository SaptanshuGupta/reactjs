import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = ({ data }) => {
  return (
    <div className="card">
      <div className="top">
        <img src={data.brandLogo} alt={`${data.companyName} logo`} />
        <button>Save <Bookmark /> </button>
      </div>
      <div className="center">
        <h3>{data.companyName} <span>{data.datePosted}</span></h3>
        <h2>{data.post}</h2>
        <div className="tag">
          <h4>{data.tag1}</h4>
          <h4>{data.tag2}</h4>
        </div>
      </div>
      <div className="bottom">
        <div className="border">
          <h3>{data.pay}</h3>
          <p>{data.location}</p>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  )
}

export default Card